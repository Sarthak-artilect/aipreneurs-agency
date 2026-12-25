# Illustrated Personal-World Web References: Rohit Khatri pitch

Researched 2026-11-05. **11 award references** (6 solo personal sites, 2 Indian, 3 adjacent: athlete hub, game-world demo, company world), **5 UX benchmarks** (creator/founder hubs), plus excluded sites.
Baseline: nesilnoble.com (owner's reference, captured in `reference/nesilnoble/`; not re-researched). This file looks for what goes **beyond** it.

**How each claim was checked**
- **Awards:** read from each site's Awwwards page on 2026-11-05 (award line, date, studio, tags, "highlighted elements", palette). "Nominee" entries do **not** count as awards and are excluded.
- **Live check:** curl with an iPhone Safari user agent on 2026-11-05 (HTTP status after redirects), then the HTML and, for JS-only sites, the main bundle was fetched and grepped for stack and phone handling (touch, joystick, "desktop only" gates). Behaviour named only by Awwwards is **unverified** unless the live HTML or bundle shows it.
- **Prices:** not applicable (no store). "Tier peers" = solo creators/educators like Rohit, flagged below.
- Self-stated awards on a site's own page are marked **self-stated (unverified)**.

---

## At a glance

| # | Site | Country | Type | Award (verified) | Signature move | Home | Worlds | Workshop | Live (mobile UA) |
|---|---|---|---|---|---|:-:|:-:|:-:|:-:|
| 1 | **Inside the Mind of Samuel Day** | DE/UK | Solo designer (tier peer) | Awwwards SOTD, 30 Nov 2020 (Herdl) | Scroll *into the head*: curtain + illustrated self | ● | ● | | 200 |
| 2 | **Shelby's Desk** | US/ID | Solo designer-illustrator (tier peer) | Awwwards HM, 13 Oct 2026 | Hand-drawn desk you rearrange; tiny guide character | ● | | ● | 200 |
| 3 | **Aurel's Grand Theater** | KR/FR | Solo creative dev (tier peer) | Awwwards SOTD, 12 May 2025 | Portfolio as a theatre; stage door; mobile joystick | ● | ● | ● | 200 |
| 4 | Bruno Simon | FR | Solo creative dev | Awwwards SOTD, 11 Nov 2019 | Drive-around 3D world; touch joystick | ● | ● | | 200 |
| 5 | Messenger (abeto) | ES | Adjacent: game-world demo | Awwwards SOTD, 10 Nov 2025 | Character on a tiny planet, multiplayer | ● | ● | | 200 |
| 6 | The Spark (Digital Panda) | US | Adjacent: studio story | Awwwards SOTD, 8 Dec 2025 | Chaptered 3D story with characters | | ● | | 200 (desktop gate) |
| 7 | Igloo Inc (abeto + Bureaux) | US | Adjacent: company world | Awwwards SOTD, 23 Jul 2024 | Scroll transitions between 3D scenes | ● | ● | | 200 |
| 8 | Lando Norris (OFF+BRAND) | UK | Adjacent: personal-brand hub (athlete) | Awwwards SOTD, 17 Nov 2025 | Personal world + store + "Helmets Hall of Fame" | ● | ● | ● | 200 |
| 9 | Huy Phan Vol.2 | VN | Solo designer (tier peer) | Awwwards SOTD, 14 Oct 2026 | Illustration-led portfolio, Rive + GSAP on Framer | ● | | | 200 |
| 10 | **Razorpay Sprint 26** | **IN** | Adjacent: Indian AI product launch | Awwwards SOTD, 26 May 2026 | 6 chapters, 100+ scroll/click interactions, Rive | ● | ● | ● | 200 |
| 11 | **Shakanksh Sinha** | **IN** | Solo frontend dev (tier peer) | Awwwards HM, 21 May 2026 | Portfolio as a retro game: Levels, Missions, Shop | ● | | ● | 200 |

Tier-peer flag (solo creators, closest to Rohit's situation): **Samuel Day, Shelby Kho, Aurel, Shakanksh, Huy Phan**. Indian: **Razorpay Sprint 26, Shakanksh**.

---

## Reference cards

### 1. Inside the Mind of Samuel Day
- **URL:** https://www.samuelday.de/ · Germany (designer at Herdl, UK studio) · solo designer portfolio
- **Award:** Awwwards **Site of the Day, 30 Nov 2020**, by Herdl; score 7.65 (Creativity 8.45). Tags: Animation, Scrolling, Single page, Illustration. Palette: 2 colours, #000 + #FF9398. Highlighted elements: "Scroll triggered animation", "Thanks for scrolling". Herdl's case study also claims a CSSDA SOTD and Awwwards Developer Award (**unverified**: not on the fetched Awwwards page).
- **Moves worth learning**
  1. **The site is a journey inside his head** (title "Inside the Mind of Samuel Day"; Herdl case study: the head opens as you scroll in). This is exactly Rohit's suggested "Inside the Mind of a Builder" narrative, proven at SOTD level. **Verified** in title; head-opening mechanic per case study (**unverified live**).
  2. **The character and the theatre are Lottie, not video:** the live HTML loads `sam-final.json` (~56 KB), `curtain.json`, `curtain-close.json`, `cursor.json`, `rope-end.json` and a "pull-it" SVG. A **pull-the-rope to close the curtain** ending is a microinteraction with meaning (the show is over). **Verified** in HTML.
  3. **Two-colour world** (black + pink). One accent colour per world keeps an illustrated site from getting noisy.
- **Informs:** Home (entry into the head), chapter transitions, footer ending.
- **Source:** https://www.awwwards.com/sites/inside-the-mind-of-samuel-day · https://herdl.com/inside-the-mind-of-samuel-day/ · live 200, Webflow + Lottie.

### 2. Shelby's Desk (Shelby Kho)
- **URL:** https://shelbykho.com/ · Indonesia, based in New York · product designer & illustrator
- **Award:** Awwwards **Honorable Mention, 13 Oct 2026**. Awwwards description: "hand-drawn illustrations, scroll-linked interactions, an in-site character, responsive components". Highlighted elements: **Spinning Self-Portrait**, **Hand-Drawn Desk & Tiny Character Dialogue**, **Scroll-linked journal flip & window closing**, **Spinning Bead Fountain at Footer**. Palette #FFBAF5 / #FFFD61.
- **Moves worth learning**
  1. **Work lives as objects on a desk.** Live copy: "Getting Shelby's desk ready", "Reset Desk", "or play the tidy up minigame", "drag me!". This is the strongest live model for Rohit's **Open Workshop**: Claude Code setups, video projects and templates as objects on a workbench. **Verified** live text.
  2. **A small guide character speaks for the owner while they're away**: "Hi, I'm MINICOM. Shelby's not here right now, but… if you move her stuff around, I won't tell. ▶ 1 of 3". Dialogue in numbered beats. **Verified** live text.
  3. **Visitor presence:** "You're visitor #" and "Leave a note? Click me!" Community warmth, no fake numbers. **Verified** live text. Selection highlight also changes colour per page (live code comment).
- **Informs:** Open Workshop (resources), About, footer.
- **Source:** https://www.awwwards.com/sites/shelbys-desk · live 200, Framer.

### 3. Aurel's Grand Theater (Aurélien Vigne)
- **URL:** https://aurelienvigne.com · Seoul (ex-Toronto) · creative developer
- **Award:** Awwwards **Site of the Day, 12 May 2025**; score 7.39. Tags: Experimental, Unusual Navigation, Sound-Audio, 3D, Microinteractions. Highlighted elements: Page Transition, Unconventional Navigation, Guides, "Smash and push stuff around!", Dusty Theater, **The stage door**, Cursor Trail, Animation on scroll. Description: "read the case studies, solve mysteries to unlock the secret page or explore freely".
- **Moves worth learning**
  1. **One metaphor holds the whole portfolio** (a theatre), and doors are the navigation ("The stage door").
  2. **Two ways through:** read straight (case studies) or explore and find hidden things (secret page). Rohit's site needs the same: a fast path for people who just want links, and a world for people who want to wander.
  3. **Phones get their own controls, not a "desktop only" banner:** the bundle contains `TutorialPanelDesktop` and `TutorialPanelMobileJoystick` components plus `isMobile` branches. **Verified** in the JS bundle (~237 KB gzip); the play feel on a phone is unverified.
- **Informs:** Home navigation, Worlds (door into each venture), hidden easter egg.
- **Source:** https://www.awwwards.com/sites/aurels-grand-theater · live 200, Vite + Vue SPA.

### 4. Bruno Simon
- **URL:** https://bruno-simon.com/ · France · creative developer and Three.js teacher
- **Award:** Awwwards **Site of the Day, 11 Nov 2019**; score 8.04 (Creativity 8.95). Tags: Games & Entertainment, 3D, Gestures/Interaction, Three.js. Palette #DF6C4F / #ECD06F. Note: the live site (title "Bruno's") has been rebuilt since 2019, so the awarded version and today's may differ.
- **Moves:** (1) **You drive through the portfolio**: projects, links and socials are places in the world. (2) **Phone controls are real:** the live bundle has joystick/"nipple" touch controls, `pointer: coarse` checks and gamepad support. **Verified** in bundle. (3) A creator who teaches (Three.js Journey) uses the portfolio itself as the proof of skill.
- **Informs:** Home as a world; credibility through craft.
- **Source:** https://www.awwwards.com/sites/bruno-simon-portfolio · live 200, Three.js, ~950 KB main bundle (too heavy to copy for Indian 4G).

### 5. Messenger (abeto). Adjacent: game-world demo
- **URL:** https://messenger.abeto.co/ · Spain (studio) · interactive piece
- **Award:** Awwwards **Site of the Day, 10 Nov 2025**; score 7.92. Tags: Art & Illustration, Storytelling, 3D, WebGL, WebSockets, Three.js. Description: "It's a small planet, but someone's gotta make the deliveries."
- **Moves:** (1) **A small character on a small planet**: a whole world on one screen, the same scale idea as Rohit's four worlds orbiting one person. (2) **Touch-first:** `TouchStart` handlers throughout the 3D bundle. **Verified**. (3) Soft, desaturated palette (#81BFBC / #C9D5C3): illustrated does not have to mean loud.
- **Informs:** Worlds overview (four worlds as places on one map).
- **Source:** https://www.awwwards.com/sites/messenger · live 200, ~500 KB 3D bundle.

### 6. The Spark (The Digital Panda). Adjacent: studio story
- **URL:** https://spark.thedigitalpanda.com/ · US studio
- **Award:** Awwwards **Site of the Day, 8 Dec 2025**; score 7.29. Highlighted elements: **Character Animations**, **Scroll 3D landscape**. Stack per Awwwards: Webflow, Cables, Blender.
- **Moves:** (1) **Chapters with a status HUD** ("CHAPTER // 01", "Progress: 0%", "Joy levels increasing among citizens"), so progress through the story is visible. (2) "Press & Hold to Start" and a sound toggle at the door.
- **Anti-pattern (the reason it's here):** the live site says *"Oh snap! This browser window is too small for such a fun experience. Please move to a larger screen"* and recommends "a laptop and headphones". **Verified** live text. For an Instagram-first creator this would lose most visitors. Rohit's site must never do this.
- **Informs:** chapter HUD (yes); desktop gate (no).
- **Source:** https://www.awwwards.com/sites/the-spark · live 200, Webflow + GSAP ScrollTrigger + Lenis + Lottie.

### 7. Igloo Inc (abeto + Bureaux). Adjacent: company world
- **URL:** https://www.igloo.inc/ · US · parent company of Pudgy Penguins
- **Award:** Awwwards **Site of the Day, 23 Jul 2024**; score 7.92. Tags: Animation, **Infinite Scroll**, **Transitions**, 3D.
- **Moves:** (1) **Scroll moves you between scenes** rather than down a page; each company/brand is its own scene. (2) A parent company presenting its child brands as worlds: the same job as "Rohit → TAPS, Agency, content, Dharma Code".
- **Informs:** Worlds section transitions.
- **Source:** https://www.awwwards.com/sites/igloo-inc · live 200, JS-only shell (HTML has no content without JS: a lesson for SEO, see verdict).

### 8. Lando Norris (OFF+BRAND). Adjacent: personal-brand hub
- **URL:** https://landonorris.com/ · UK · F1 driver's personal brand
- **Award:** Awwwards **Site of the Day, 17 Nov 2025**; score 8.18. Tags: Colorful, 3D, Gestures/Interaction, WebGL, GSAP, Webflow. Palette #D2FF00 / #111112.
- **Moves worth learning**
  1. **Personal world + store + content in one hub:** nav = Home, On Track, Off Track, Calendar, Store. "Off Track: campaigns, shoots and other promotional materials for fans". **Verified** live text.
  2. **Collections as a hall of objects:** "Helmets Hall of Fame: from his iconic blobs to innovative one-off designs". A personal archive shown as collectable objects. **Verified** live text.
  3. **Phone-first, enforced the other way round:** on a landscape phone it says *"Please rotate your device, This is a vertical drive."*, and it has a "tap to lock / Back to scroll" control. Portrait is the designed experience. **Verified** live text. One stark accent (acid lime on near-black).
- **Informs:** Home (identity + worlds), Creator world, Open Workshop as a "hall".
- **Source:** https://www.awwwards.com/sites/lando-norris · live 200, Webflow + GSAP ScrollTrigger + Lenis; the rotate prompt sits in a `mob-landscape-rive` embed (Rive suggested by the class name, unverified).

### 9. Huy Phan Vol.2
- **URL:** https://huyml.co/ · Ho Chi Minh City, Vietnam · independent designer/art director
- **Award:** Awwwards **Site of the Day, 14 Oct 2026**; score 7.67. Tags: Typography, Illustration, Filters and Effects, About Page; GSAP, Three.js, Framer. Palette #FF4949 / #181818. Site also states "FWA of the Day" and "CSSDA Website of the Day" (**self-stated, unverified**).
- **Moves:** (1) **Rive inside a static-ish site builder:** the live HTML references six `.riv` files alongside GSAP. **Verified**. Proof that a rigged character can be small islands, not a full WebGL app. (2) Proof of credibility as a short line ("Recognition") near the top, not a logo wall.
- **Informs:** Home hero (character as Rive island), proof row.
- **Source:** https://www.awwwards.com/sites/huy-phan-vol-2 · live 200, Framer.

### 10. Razorpay Sprint 26 (Indian)
- **URL:** https://razorpay.com/sprint/26 · India · fintech product-launch site (adjacent)
- **Award:** Awwwards **Site of the Day, 26 May 2026**, by Razorpay Design. Tags: Art & Illustration, Technology, Scrolling, Illustration, 3D, Microinteractions, WebGL, Three.js, Webflow. Description: "100+ product updates brought to life through 100+ scroll and click triggered interactions."
- **Moves worth learning**
  1. **Chaptered with Roman numerals:** I. Agentic Stack → VI. Business Banking, each a world. **Verified** live nav.
  2. **Rive at scale for an Indian audience:** the live HTML references 43 `.riv` files plus `@rive-app`, alongside Three.js and GSAP. An Indian, AI-themed SOTD that ships rigged illustration. **Verified**.
  3. **Every chapter ends in a real action** ("EXPLORE", "READ MORE", "GET ACCESS"): spectacle that still converts.
- **Informs:** Worlds (one chapter per venture with a clear exit link), the AI Turning Point chapter.
- **Source:** https://www.awwwards.com/sites/razorpay-sprint-26 · live 200.

### 11. Shakanksh Sinha (Indian)
- **URL:** https://shakanksh.com/ · India · freelance creative frontend developer
- **Award:** Awwwards **Honorable Mention, 21 May 2026**. Description: "Retro video game-themed portfolio". Highlighted elements: Entry Animation, Card Flip Animation, Pricing, FAQ, Contact & Footer, Page Animation (case study).
- **Moves worth learning**
  1. **The site is a game, and the sections are levels:** "Level 02 — Stats: The Player. 'Protagonist loaded.'", "Missions: Active Missions: 2", "Level 03 — Shop: The Shop Has Moved… Fast Travel ▸ threeone.shakanksh.com". A venture that moved gets a **"Fast Travel" door** to its own site. **Verified** live text. This is the cleanest model for linking out to TAPS, the Agency and The Dharma Code without breaking the story.
  2. **Desktop and phone get their own prompts:** "Press tab to continue" and "Tap to continue". **Verified** live text.
  3. **Ability/weakness card** ("Ability: Pixel Transfer… WEAKNESS: Half-Baked Designs"): personality told through a playful format, still truthful.
- **Informs:** About (character sheet), Worlds (fast-travel doors), FAQ.
- **Source:** https://www.awwwards.com/sites/shakanksh-sinha · live 200, Next.js + GSAP + Lenis.

### Considered and excluded

| Site | Why excluded |
|---|---|
| Mariano Pascual (Awwwards SOTD 31 Jul 2018, "cartoon desktop / Mariano Pascual operating system") | Award verified, but the live URL now redirects to a Cargo portfolio (`marianopascual.cargo.site`). The awarded site is no longer live. The pattern (portfolio as an illustrated OS desktop) is noted under pattern 6. |
| David Heckhoff (Awwwards HM, 2 May 2022) | Live 200, but a WebGL developer portfolio with no character or story. Adds nothing beyond Bruno Simon. |
| 31 for 31 (has a `#shelf` section), Four-Chapter Portfolio, Dev in the Hood, Cybear World, Inherited: Me Myself and Sam, Eemon's Portfolio, Bettr Academy, Chande Bootcamp 2026 | Awwwards **Nominee** only, which is not an award under this file's rule. Worth a look by eye later (shelf and chapter ideas). |
| Nathan Smith (SOTD 2 Jan 2023), Self Aware (SOTD 27 May 2023), Olha Lazarieva (SOTD 2 Oct 2025) | Awards verified, but they are minimal/typographic, with no character or world. Off-category. |
| The boring blog (Awwwards HM 14 Oct 2026, personal AI/engineering blog) | Award verified, but the Awwwards page gives no elements and the live content was not checked. Candidate for a later look as a blog layout. |
| nesilnoble.com | Owner's reference, already captured. Live 200 today; fingerprint shows Vite + GSAP ScrollTrigger + Lenis + Swup (page transitions over a multi-page site), which supports the static-first plan. |

---

## UX benchmark: creator/founder hubs (they teach the job, not the look)

| Hub | URL | Live (2026-11-05) | Job it does well | Learn for Rohit |
|---|---|---|---|---|
| Marc Lou | https://marclou.com/ | 200 | Ventures with **live numbers** ("43 startups", per-startup revenue), newsletter count, social counts in one scroll | A venture card = name + one line + one real metric + link. Use only facts Rohit confirms (FACTS.md 📄 rows need sign-off). |
| Pieter Levels (levels.io) | https://levels.io/ | 200 | Nav: "projects · stats · investments · llms · mcp"; pinned "List of all my projects ever"; filter by blog/X posts/podcasts | One **"everything I've built" index page** for people who skip the story; an `llms.txt`-style page fits an AI educator. |
| Josh W. Comeau | https://www.joshwcomeau.com/ | 200 | Educator hub: articles, courses, "goodies" in the nav; playful microinteractions even on the 404 ("Disable flashlight effect") | Free resources as a first-class nav item; delight in small places, not in the way of reading. |
| Simon Willison | https://simonwillison.net/ | 200 | Daily AI notes, "TILs", "Tools", tag counts (e.g. vibe-coding 103) | Open Workshop needs **tags and counts** so it reads as a living library, not a static list. |
| Ankur Warikoo (Indian) | https://ankurwarikoo.com/ | 200 | Ventures (WebVeda, IGC, Monzy), content channels, free resources (eBooks, wallpapers, quotes), books, WhatsApp channel | Indian audience expects **WhatsApp channel** and Instagram as primary follows; group "free" items clearly. Look is dated: learn the structure only. |
| Ali Abdaal | https://aliabdaal.com/ | **403** (Cloudflare bot check) | Not verified | Excluded from claims. |

---

## Synthesis: recurring patterns

| # | Pattern | Seen in | Rohit fit on phones |
|---|---|---|---|
| 1 | **Scroll *into the mind*** (head opens, camera dives in) as the site's entry | Samuel Day (SOTD), nesilnoble baseline | ✅ One pinned scene with an SVG/Lottie or Rive head, scrubbed by scroll. Under 100 KB, works in portrait. Matches the brief's "Inside the Mind of a Builder" directly. |
| 2 | **Chaptered colour worlds** (each venture its own palette and scene, numbered chapters, progress HUD) | Razorpay (I–VI), The Spark (Chapter // 01, Progress %), Igloo (scenes), Samuel Day (2-colour) | ✅ Full-screen colour swaps are cheap on phones. One accent per world (TAPS, Agency, Content, Dharma Code distinct and calmer). Keep a visible chapter index for skipping. |
| 3 | **Rigged character as small Rive islands** (blink, look, react) rather than one big WebGL app | Huy Phan (6 .riv), Razorpay (43 .riv), Lando (likely Rive, unverified) | ✅ Rive state machines are small and touch-friendly; use tap and tilt (not hover) for phone reactions. Needs the illustrated Rohit rig first (asset gap). |
| 4 | **Guide character who talks in short numbered beats** | Shelby (MINICOM "1 of 3"), Shakanksh ("Protagonist loaded.") | ✅ Speech bubbles are just text, so they're accessible and light. Mini-Rohit can introduce each world in one line. No invented quotes: copy must trace to FACTS.md. |
| 5 | **Resources as objects you can pick up** (desk, hall of fame, shelf) | Shelby's desk ("drag me!", "Reset Desk"), Lando "Helmets Hall of Fame", 31 for 31 shelf (nominee) | ⚠️ Free drag-around on a phone fights scroll. Phone version: a **horizontal shelf/drawer of objects** (swipe), each opening a card with the link. Desktop gets the free-form workbench. Same feel, different input (MOBILE-PARITY). |
| 6 | **One metaphor holds the whole site** (theatre, game levels, OS desktop, planet) | Aurel (theatre), Shakanksh (game levels), Mariano (OS, excluded: not live), Messenger (planet) | ✅ Pick one for Rohit (e.g. a builder's workshop/mind) and name sections in it. A fixed "skip to links" bar keeps it from becoming a puzzle. |
| 7 | **"Fast travel" doors to ventures that live elsewhere** | Shakanksh ("Shop relocated… Fast Travel"), Aurel ("stage door"), Razorpay (chapter CTAs) | ✅ Each world ends in a door to theaipreneurs.school / thedharmacode.in etc. Use a View Transition for the door animation. Links only once confirmed (brief). |
| 8 | **Phone-specific controls instead of a desktop gate** | Aurel (MobileJoystick panel), Bruno (touch joystick), Messenger (touch), Shakanksh ("Tap to continue"), Lando ("rotate… vertical drive") | ✅ Required. Rohit's audience is Instagram on phones. Portrait is the main canvas. |
| 9 | **Desktop-only gate / "use a laptop and headphones"** | The Spark | ❌ Loses the Instagram audience at the door. Never ship. |
| 10 | **Explorable 3D world you drive/walk through** | Bruno Simon (~950 KB bundle), Messenger (~500 KB), Igloo | ❌ for the main path on Indian 4G and mid-range Android: heavy, slow first paint, JS-only HTML (Igloo's HTML is empty without JS, which hurts SEO). ⚠️ acceptable later as an optional "play" easter egg. |
| 11 | **Visitor presence and notes** ("You're visitor #", "Leave a note") | Shelby | ⚠️ Warm and community-like, but it needs a backend and moderation. Static-first alternative: link a "say hi on Instagram" note. Never show fake counts (TAPS principle: no fake scarcity). |
| 12 | **Playful character sheet / stats card** for the About | Shakanksh (Stats, Ability, Weakness) | ✅ Great on phones (a card). Facts only: Microsoft PM, TEDx, UNESCO are ✅ verified; Xbox, follower counts and the founder-count conflict need Rohit to confirm. |
| 13 | **Hidden secrets / unlockables** | Aurel (mysteries unlock a secret page), Shelby (tidy-up minigame), Josh Comeau (404 flashlight) | ✅ Cheap delight. Keep it optional and never hide primary links behind it. |
| 14 | **Static-first stack with motion islands** | nesilnoble (Vite + Swup + GSAP), Samuel Day (Webflow + Lottie), Huy/Razorpay (Rive in a static builder), Shakanksh (Next + GSAP + Lenis) | ✅ No award site here uses Astro, but the winning pattern is "static HTML + small motion islands + page transitions", which is exactly Astro's model: Astro + View Transitions + GSAP ScrollTrigger + Rive/Lottie islands, with content in the HTML for SEO. |

**Verdict.** The move beyond nesilnoble is **one owned metaphor, made playable on a phone**. Rohit should own:
1. **Scroll into the mind:** a single pinned Rive/SVG scene where illustrated Rohit's head opens and the camera dives in (pattern 1). This is the signature.
2. **Chaptered colour worlds:** one chapter, one accent colour and one scene per world, with a numbered chapter HUD and a skip index (pattern 2). The Dharma Code gets a slower, quieter world.
3. **A living character:** small Rive islands (blink, look, react to tap/tilt) and a mini-Rohit guide speaking in short beats (patterns 3 and 4).
4. **The Open Workshop as a workbench:** resources as objects, free-form on desktop and a swipeable shelf/drawer on phones, each with tags and counts like Simon Willison's (patterns 5 and 14).
5. **App-like doors:** View Transition "fast travel" doors into each venture's site (pattern 7), plus one plain "everything I've built" index for people who skip the story (levels.io).
6. **Stark palette under the colour:** an off-white or near-black base with one accent per world, so the illustration carries the colour (Samuel Day, Lando).

Leave out: desktop gates, a full 3D walkable world on the main path, autoplay sound, fake counters, and any claim not in FACTS.md. Budget: first view under ~300 KB on 4G, the character rig under ~150 KB, and every motion built in its phone version in the same pass (MOBILE-PARITY).
