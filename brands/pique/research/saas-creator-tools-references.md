# Futuristic SaaS / Creator-Tool Web References: Pique pitch

Researched 2026-11-10 (local session, live fetches allowed). **13 references** in the main list: 11 with a verified Awwwards award, 1 Indian site (CRED, award unverified), 1 award-verified site that blocks bots (Cash App). Category leaders are in a separate **UX benchmark** table; they teach conversion, not the look.

No earlier `library/research/` file covers SaaS or creator tools (only jewellery and lingerie exist), so this one starts fresh.

**How each claim was checked**
- **Award / feature claims** come from each site's Awwwards page, fetched on 2026-11-10: award type, date, studio, score, palette, tags and "highlighted elements". Awwwards names the elements but doesn't describe them.
- **Live check** = HTTP status from curl on 2026-11-10, **plus a real-browser pass** (Playwright/Chrome at 1440×900 and an emulated phone at 390×844: 6 frames each, wheel-scrolled). Filmstrips are in `research/live-checks/<name>_d.jpg` (desktop) and `<name>_m.jpg` (phone). Moves marked **seen** were seen in those frames or in the rendered page text. Moves marked **Awwwards element** were named on Awwwards but not seen by us.
- **Prices** come from each tool's own `/pricing` page as served to an India session on 2026-11-10. Some sites serve geo-prices (₹ or $). Pique has no prices (`source/missing.md`).
- **Pique's own data:** only `source/brand.json`. Nothing below is a Pique fact. **Never copy** any site's layout, assets, copy or code. Learn the pattern, then rebuild it from Pique's own content.

---

## At a glance

| # | Site | Country | Tier / price | Signature move | Award | Live |
|---|---|---|---|---|---|:-:|
| 1 | **Grail** (iOS app, pre-launch) | — (unverified) | Pre-launch app, waitlist only | Pinned **phone mock** inside numbered **chapters**, with a sticky "Join Waitlist" pill | SOTD 4 Nov 2026 | 200 ✔ |
| 2 | **Linearity** | AT/DE (unverified) | **Price peer:** $8–10 / $25–30 / $67–80 per month | **Slot-machine headline** + creative cards flying around a pinned glow stage | HM 20 Jan 2026 (and HM 2023) | 200 ✔ |
| 3 | **Cerebrium** | US/ZA (unverified) | B2B SaaS, usage-based | Dark hero → light cards, **sticky feature index**, benchmark bars, terminal | SOTD 10 Sep 2026 | 200 ✔ |
| 4 | **Moto** card | EU (unverified) | Premium fintech, "Apply for Access" | Near-black, 3D card, **toast notifications** over a globe | SOTD 24 Sep 2026 | 200 ✔ |
| 5 | **CRED** 🇮🇳 | India | Consumer fintech (free app) | **Scroll-filled serif text**, product on a plinth, green-lit cards | none verified | 200 ✔ |
| 6 | **Why Zero** (Zero University) | — (unverified) | AI-native education, waitlist | **Gesture gate** ("draw a zero"), personalised waitlist reward | SOTD 7 Sep 2026 | 200 ✔ |
| 7 | **Vectr** | US (unverified) | AI staffing service | Pinned 3D scene beside a **numbered 4-step** list that advances on scroll | SOTD 11 Jul 2026 | 200 ✔ |
| 8 | **Heron AI** | US (Denver, seen on site) | AI agent SaaS | **System-boot preloader**, line drawing → render, **drag-to-reveal demo** | SOTD 12 Oct 2026 | 200 ✔ |
| 9 | **Patch AI** | — (unverified) | Clinic lead-automation service, "Inquire on pricing" | **Pain list that lights up** row by row, phone with an SMS thread | HM 12 Jul 2026 | 200 ✔ |
| 10 | **Butter** | — (unverified) | **Price peer:** creator video editor, Free / $18 / $30 / $59 per month | Inline icons inside the headline, **timeline UI as the hero** | SOTD 28 Sep 2026 | 200 ✔ |
| 11 | **Jitter** | FR (unverified) | **Price peer:** creator motion tool, Free + Pro/Max | **Scroll text fill**, colour feature cards with micro-animations | SOTD 3 May 2025 | 200 ✔ |
| 12 | **Edolus** | — (unverified) | AI infrastructure (concept-heavy) | **Letter-scramble headline** resolving out of noise | SOTD 4 Oct 2026 | 200 ✔ |
| 13 | **Cash App: Fall Release** | US | Consumer fintech app | Green-on-white feature slideshow with phone UI | HM 4 Mar 2026 | **403*** |

\*403 = blocks bots (curl and Playwright). The award is verified; the live page is unverified.

**Price peers** (≤ ~$30/month creator SaaS, freemium entry like Pique's "Freemium entry · Paid creator plans · Team/agency upgrades"): **Linearity**, **Butter**, **Jitter**.
**Indian:** **CRED** (award unverified; the strongest Indian dark, futuristic consumer site we checked live). Why Zero's studio lead (Sindhur Dutta) may be Indian, but its country is **unverified**.
**Functional peer:** **Patch AI** solves the same problem as Pique ("Leads sit untouched in your inbox · Follow-ups slip through the cracks", seen), for clinics instead of creators.

---

## Reference cards

### 1. Grail: "Reclaim your life" (closest structural peer)
- **URL:** https://grail-app.com/ · iOS self-improvement app · **pre-launch, waitlist only** (like Pique's "Coming soon")
- **Award:** Awwwards **Site of the Day, 4 Nov 2026**, by denormalized. Score 7.35. Tags: Mobile & Apps, Scrolling, Single page, Storytelling, 3D, WebGL, Matter.js, Blender. Elements: Hero, Preloader, **Quest Card Flow**, Stats section, Totems, Guilds, **Waitlist+footer**.
- **Moves worth learning**
  1. **Pinned phone mock inside numbered chapters** ("About Problem · Chapter 01", "About Timer · Chapter 02", "About Journey · Chapter 03", "About Voice Feedback · Chapter 04"). The phone screen changes per chapter while the copy scrolls past (**seen**, desktop and phone).
  2. **Sticky "Join Waitlist" pill** at the bottom of every frame, desktop and phone (**seen**). It is the only CTA on a pre-launch page.
  3. Hero of physics-tumbling **app cards** (Matter.js per Awwwards) behind a giant serif headline. The chapter background colour shifts black → lilac (**seen**).
- **Phone (seen):** the phone version keeps the chapters and the phone mock inline per chapter, not a shrunken pinned stage. This is the MOBILE-PARITY translation done right.
- **Informs:** hero, How it works (Engage → Capture → Convert as chapters), waitlist.
- **Live:** 200, real-browser pass OK (`live-checks/grail_*.jpg`). Award: https://www.awwwards.com/sites/grail

### 2. Linearity (price peer)
- **URL:** https://www.linearity.io/ · AI design generator for marketing creatives · **$10/$8 (annual) per month individual, from $30/$25 team, from $80/$67 business** (pricing page, 2026-11-10)
- **Award:** Awwwards **Honorable Mention, 20 Jan 2026**, by Konpo (also HM 9 Aug 2023). Elements: Product Capabilities, **Scroll Animation**, **Horizontal Scroll Animation**, Showcase Video, Product Explanation, Interaction.
- **Moves**
  1. **Slot-machine headline:** "Let [avatar Lena] from [Ecommerce] create [Product Banner]", with chips that swap (**seen** in the HTML text, "Let Susan from Marketing create Q4 Event Slides", and in frames).
  2. **Pinned glow stage:** a dark field with a warm gradient bloom. Real social-post creatives fly in around a centred line that changes ("**Prompted / Designed / Created** in seconds", underlined word) (**seen**).
  3. "Describe it. Tweak it. Use it everywhere." The product UI window assembles in the glow at the end of the pin (**seen**).
- **Informs:** hero headline (Pique's "comments, DMs, and engagement → leads, conversations, and customers" is a ready-made word swap), the feature stage.
- **Live:** 200, 28.6k px desktop page (`live-checks/linearity_*.jpg`). Award: https://www.awwwards.com/sites/linearity-2

### 3. Cerebrium
- **URL:** https://cerebrium.ai/ · serverless AI infrastructure · usage-based pricing, B2B
- **Award:** Awwwards **SOTD, 10 Sep 2026**, by Louis Paquet, KOKI-KIKO, Domaine Public and others. Stack: GSAP, Three.js, Cinema 4D (the HTML also shows Astro, Lenis, Lottie). Elements: **Lottie Features Animations**, Interactive WebGL Globe with Force Field, **Transparent Pricing Calculator**, Intro animation + WebGL scene.
- **Moves:** (1) A dark magenta 3D hero with "Quickly / Scale / Globally" and **"Click and hold"** to interact (**seen** in text; "Play video" on phone). (2) A **sticky feature index** ("2–4s Cold Starts / Elastic GPU Scaling / Your Code, Your Way / Observability"): the active item lights while the cards beside it change (**seen**). (3) Proof as UI, not claims: benchmark bars (3.8s vs 42s vs 71s vs 156s), a live-looking terminal, a region map (**seen**).
- **Informs:** features section (6 Pique features as an index), Campaign Snapshot as "proof as UI" (labelled sample).
- **Live:** 200 (`live-checks/cerebrium_*.jpg`). Award: https://www.awwwards.com/sites/cerebrium

### 4. Moto: "Built for modern wealth"
- **URL:** https://www.moto-card.com/ · premium card · **"Apply for Access"** gating (a waitlist pattern)
- **Award:** Awwwards **SOTD, 24 Sep 2026**, by Properly Studio. Palette **#0B0C07 / #E1E5E5** (near-black, as Pique's brief asks). Stack: GSAP, Three.js, Webflow (HTML also shows ScrollTrigger, Lenis, Rive).
- **Moves:** (1) A 3D card rises from a plinth and turns on scroll (**seen**). (2) **Toast notifications pop over a night globe**: "Transaction Successful / Hotel Booked / Jet Booked" (**seen**). This is the exact grammar of Pique's "DM sent / Lead captured / Link clicked". (3) A ticker of numbers and **live world clocks** make the page feel "on" (**seen**).
- **Informs:** hero ambience (event toasts), the stark near-black palette.
- **Live:** 200 (`live-checks/moto_*.jpg`). Award: https://www.awwwards.com/sites/moto-finance

### 5. CRED (Indian)
- **URL:** https://cred.club/ · India · members-only credit-card and UPI app (free to download)
- **Award:** **none verified.** Searches of Awwwards (`/sites/cred`, `/sites/cred-club`: 404) and CSS Design Awards found nothing. It is included as the Indian reference for look and tone only.
- **Moves:** (1) **Scroll-filled manifesto text**: a large serif paragraph whose words turn from grey to white as you scroll ("the story of CRED begins with trust…") (**seen**, phone). (2) Products as **objects on a plinth** in a black void, with phones and cards lit by a **green** edge glow (**seen**). (3) Short, confident lowercase headlines ("upgrade your life. bit by bit.") (**seen**).
- **Informs:** the Problem section (Pique's four problem lines as a scroll-filled statement), product-as-object lighting for the phone mock.
- **Live:** 200 (`live-checks/cred_*.jpg`).

### 6. Why Zero (Zero University)
- **URL:** https://why.zero.university/ · AI-native education · waitlist
- **Award:** Awwwards **SOTD, 7 Sep 2026**, by Sindhur Dutta / Zero. Score 7.73. Palette **#FFFFFF / #01C654 (green)**. Elements: Responsive Text Sprites, **Narrative Scroll**, **Waitlist Form with Personalized Origami**, **Page Unlock**, **Hold to proceed**, Shader interactions.
- **Moves:** (1) A **gesture gate**: "DRAW A ZERO" with a circular progress stroke over a green hand (**seen**, phone and desktop). (2) **The waitlist gives back something personal** (an origami made for you, per Awwwards). (3) Hold-to-proceed pacing.
- **Caution:** the page is one viewport tall until you draw. A gate in front of a sales page hurts conversion. Learn the **"reward on joining"** idea, not the gate.
- **Informs:** waitlist ("founding creator" card generated on submit).
- **Live:** 200 (`live-checks/whyzero_*.jpg`). Award: https://www.awwwards.com/sites/why-zero

### 7. Vectr
- **URL:** https://vectrfl.com/ · AI-driven staffing
- **Award:** Awwwards **SOTD, 11 Jul 2026**, by Utsubo and Den. Stack: Three.js, Astro (HTML also shows Rive). Elements: Scroll animations, Page transition.
- **Moves:** (1) A **pinned isometric 3D scene beside a numbered list (01–04)**. The active step expands with body copy and a progress line while the scene changes (**seen**). (2) On phone, the scene sits above the list and the active step expands in place (**seen**), the right translation. (3) A pale, monochrome-blue world, with a single accent (light streak) to guide the eye.
- **Informs:** How it works (3 steps: Engage / Capture / Convert).
- **Live:** 200 (`live-checks/vectr_*.jpg`). Award: https://www.awwwards.com/sites/vectr

### 8. Heron AI
- **URL:** https://heronaiapp.com/ · AI agent inside design tools
- **Award:** Awwwards **SOTD, 12 Oct 2026**, by Bearplus. Score 7.7. Stack: GSAP, Webflow, Canvas API. Elements: **Preloader**, **Hero interaction**, Story-telling, Featured products.
- **Moves:** (1) A **system-boot preloader log**: "001 INITIALIZE CORE SYSTEM … 010 START EXECUTION", with X/Y px coordinates (**seen** in text). (2) A **line drawing becomes a rendered building** as you scroll (**seen**). (3) **"Click and drag your mouse to see violations"**: the demo is interactive, and code-violation tags appear on the model (**seen** in text).
- **Informs:** "Create Flow" moment (a flow assembling like a boot log: Trigger → Keyword → DM → Lead), an interactive mini-demo.
- **Live:** 200 (`live-checks/heron_*.jpg`). Award: https://www.awwwards.com/sites/heron-ai

### 9. Patch AI (functional peer)
- **URL:** https://thepatchsystem.com/ai · AI lead follow-up for clinics · "Inquire on Pricing"
- **Award:** Awwwards **Honorable Mention, 12 Jul 2026**, by Rogue Studio. Palette #040404. Elements: Scrolling Animations, Intro Animation, Features.
- **Moves:** (1) A **pain list that lights up row by row** as you scroll. Four numbered pains; the active one turns gradient while the others stay dim (**seen**, phone). (2) "There's a better way" **pixel-block wipe** from black to a gradient (**seen**). (3) The feature proof is a **phone showing an automated SMS thread** (**seen**).
- **Informs:** Problem (4 pains from `brand.json`), Solution transition, the DM-thread phone.
- **Live:** 200 (`live-checks/patch_*.jpg`). Award: https://www.awwwards.com/sites/patch-ai

### 10. Butter (price peer)
- **URL:** https://www.butter.video/ · video editor for creatives · **Free; Basic $18, Pro $30, Business $59 per month** (pricing page)
- **Award:** Awwwards **SOTD, 28 Sep 2026**, by ToyFight. Stack: WebGL, React, P5.js. Elements: Timeline, Home, Navigation, Footer.
- **Moves:** (1) **Inline icons set inside the headline sentence**, between the words (**seen**). (2) **The product's own timeline UI is the hero visual**, scrubbing through creative "blocks" (**seen**). (3) A dark tile gallery of "blocks" (motion graphics, kinetic type, shaders) as the feature catalogue (**seen**).
- **Watch-out:** the cookie banner covers about 40 % of the first screen (**seen**). Don't repeat it.
- **Informs:** feature grid as a catalogue of "flows/templates" (comment-to-DM, freebie delivery).
- **Live:** 200 (`live-checks/butter_*.jpg`). Award: https://www.awwwards.com/sites/butter

### 11. Jitter (price peer)
- **URL:** https://jitter.video/ · motion design for creative teams · **Free + Pro + Max (amounts render client-side; not captured)**
- **Award:** Awwwards **SOTD, 3 May 2025**, by Antinomy Studio and Ingamana. Tags: Animation, Microinteractions, Startups.
- **Moves:** (1) **Scroll text fill**: a long statement fills from grey to black word by word (**seen**, phone). (2) Feature cards in flat brand colours, each with **one tiny live animation** (an easing curve, "5×") (**seen**). (3) A template rail opens real outputs ("Open template ↗"), so proof comes as artefacts (**seen**).
- **Informs:** feature cards (one micro-animation per Pique feature), template rail.
- **Live:** 200 (`live-checks/jitter_*.jpg`). Award: https://www.awwwards.com/sites/jitter

### 12. Edolus (technique source only)
- **URL:** https://edolus.com/ · AI infrastructure concept site
- **Award:** Awwwards **SOTD, 4 Oct 2026**, by Yann Trevelot / Vertex3D. Stack: WebGL, GSAP, GLSL, sound.
- **Moves:** (1) **Letter-scramble headline**: "INTELLIGENCE AT PLANETARY SCALE" resolves from scattered letters (**seen**, mid-resolve frame). (2) A slow cinematic preloader into the hero, with an "Initiate system" CTA and "Experience with headphones" (**seen**).
- **Caution:** a 900 px-tall page with no scroll content; heavy WebGL. Take **only** the scramble (~1 KB of JS) for one word, for example "growth."
- **Live:** 200 (`live-checks/edolus_d.jpg`). Award: https://www.awwwards.com/sites/edolus

### 13. Cash App: Fall Release (award verified, live blocked)
- **URL:** https://cash.app/new · US consumer fintech
- **Award:** Awwwards **Honorable Mention, 4 Mar 2026**, by index. Palette **#00E013 (green) / #FFFFFF**. Elements: **Cash App Scroll**, New Loader, **Feature Slideshow**.
- **Moves (Awwwards elements, not seen):** a release page built as a scroll-driven feature slideshow of phone UI in a single acid green.
- **Live:** **403** to curl and to Playwright/Chrome (bot protection). Unverified live. Award: https://www.awwwards.com/sites/cash-app-fall-release

### Considered and excluded

| Site | Award | Why excluded |
|---|---|---|
| Igloo Inc (igloo.inc) | SOTD 23 Jul 2024 | Live 200, but it's a crypto parent-company 3D ice world: heavy WebGL and no product UI. Little transfers to a phone-first SaaS page |
| Opal Tadpole | SOTD 11 Jan 2024 ("Show don't tell", "hand flip") | The awarded URL now redirects to the op.al home: the awarded page is no longer live |
| Squarespace Foundations | SOTD 1 Sep 2026 | Brand guidelines site, not a sales page |
| SSTR, Mecha, Aspen Search, DeepBook | SOTD Aug–Nov 2026 | B2B industrial/finance: clean, but no product-UI or creator angle |
| Cyera "Secure the unknown" | HM 10 Oct 2026 | Enterprise security campaign; purple palette and tone don't fit |
| Dimension.dev | HM 26 Sep 2023 | Live page is a JS shell with no rendered text in curl; older |
| Linear, Raycast, Huly, Antimetal, Fey | — | No Awwwards page found (`/sites/<slug>` 404); not verifiable |

---

## UX benchmark: category leaders (conversion, not look)

Live-checked 2026-11-10 with curl (HTTP status) and a text read of the landing page and the pricing page. **None of their numbers or claims belong to Pique.**

| Tool | Country | Live | Trust device (seen) | Pricing shown (seen) | Entry CTA / waitlist | Demo device | Lesson for Pique |
|---|---|:-:|---|---|---|---|---|
| **ManyChat** | US | 403 (bot wall) | Structure read in a browser earlier (`source/content/reference-manychat-home.md`): creator testimonial marquee, partner claims | Not fetched (403) | "Get started" ×3 | Pinned phone mock beside 4 use cases; before/after inbox | The **phone-mock comment→DM** is the category's core proof. Pique must show it better, without the borrowed claims |
| **Inrō** | EU | 200 | "**Meta Tech Provider**", "Trusted by 10,000+ creators and brands", GDPR, FAQ "Can I automate DMs without getting banned?" | Free €0; Pro **from €12.99/mo**; Managed €299/mo; 14-day trial, no card | Start free + **Get a demo** | "Four things running in your DMs"; "first automation live in 5 minutes" | **The ban fear is the #1 objection.** Pique's answer is `[needs client input]`. Never claim Meta status |
| **CreatorFlow** | — | 200 | Meta Tech Provider, **4.1/5 Trustpilot**, "+35,000 creators & brands" | Free; Pro **$12–15/mo**; Growth **$24–30/mo**; DM packs from $5 | Start for Free | **Hero is a live comment→DM thread** ("Need the LINK please!" → "DM sent" → "Here's your link!") | Show the *conversation* in the first screen, not a headline about it |
| **LinkDM** | — | 200 | "Meta Business Partner", "60,000+ creators", "1.5M+ DMs daily", reviews with follower counts | $19 shown; promo banner | Create account, free, no card | Feature breakdown | Emoji-heavy trust bar and promo banner feel cheap. Pique goes quieter |
| **Zorcha** | India (FAQ "Is Zorcha an Indian company?") | 200 | "Meta Verified", GST-invoice FAQ, "cheaper than ManyChat?" FAQ | **Free $0 unlimited DM automation**; Pro $14.99; Ultimate $39.99; Business $109.99 | Get Started / Start for free | Numbered "1 When someone comments… 2 Text them in DMs" | **Indian price anchor is free and unlimited.** Pique's "India-friendly" must be shown, not just said (`[needs client input: prices]`) |
| **SuperProfile** | India | 200 (→ /in) | "Verified **Meta Tech Provider**", Inc42 / Forbes mentions | "Creator Plan starting at just **₹99**"; free forever with unlimited AutoDMs; $ plans on /pricing ($10–$119/mo) | Start for Free | Announcement bar "Auto-DM on every post" | ₹ prices and a GST/bank-payout FAQ build Indian trust |
| **Linktree** | AU | 200 | "Trusted by 70M+", celebrity handles, "Is Linktree safe?" FAQ | **Geo-priced in ₹** (₹0 Free; paid tiers up to ~₹2,205/mo seen) | Get started for free / free trial | Live profile previews | Local-currency pricing on an Indian IP: Pique should show ₹ first |
| **Beacons** | US | 403 home / 200 pricing | "trusted by Instagram, TikTok…" FAQ | Free $0; $10/mo; Plus $25–30/mo | Start for free | AI credits per plan | Plan cards name the outcome ("Drive sales and partnerships") |
| **Stan Store** | US | 200 (JS shell, no text without JS) | — (not rendered) | — | — | — | Unreadable without JS: a reminder to server-render Pique's copy |
| **Kajabi** | US | 200 | "$12B+ earned by creators", "100K+ businesses", Free Live Virtual Summit banner | $143–$499/mo; 14-day trial; 30-day money-back | Start Free Trial | "Watch a product demo" | High-ticket. Pique sits far below; the useful idea is the "see exactly how it works" demo slot |
| **Instamojo** | India | 200 | "Indian #D2CTech" positioning | ₹0/year; ₹3,999/year | Create free website | — | Annual ₹ pricing is normal for Indian SMB buyers |

**What the leaders agree on** (and Pique, pre-launch, can or can't use):

| Leader convention | Pique can use? |
|---|---|
| Meta partner / Tech Provider badge | ❌ No: not a fact. FAQ "Is it safe for my account?" → `[needs client input]` |
| User counts, Trustpilot, testimonials | ❌ None exist. Replace with the **founding-creators waitlist** |
| Free plan named up front | ⚠️ "Freemium entry" is a fact; the limits are `[needs client input]` |
| Live comment→DM thread in the hero | ✅ The best-converting device in the category; built in HTML/SVG |
| 3-step "how it works" | ✅ Engage / Capture / Convert (`brand.json`) |
| Ban-fear FAQ | ✅ Question yes; answer `[needs client input]` |
| ₹ pricing for Indian visitors | ✅ Structure yes ("India-friendly pricing" is a fact); amounts `[needs client input]` |

---

## Synthesis: pattern-fit table

Phone fit uses `library/motion/MOBILE-PARITY.md` (§1 translations, §2 budgets). Cost: **S** < ½ day, ≤ 3 KB JS · **M** ½–1½ days, ≤ 10 KB · **L** 2+ days or > 25 KB / WebGL.

| # | Pattern | Seen in | Fit for Pique | Phone fit | Cost |
|---|---|---|---|---|---|
| 1 | **Pinned phone mock + chaptered steps**: the phone screen changes per chapter (comment arrives → keyword lights → DM sent → lead added) | Grail (seen), Vectr (seen), ManyChat structure | ✅ This *is* the product moment. The brief already shows the phone | ✅ Grail does the translation: phone inline per chapter, scene plays at ≥ 50 % in view (`playInView`), sticky ≤ 40 % only if needed | M |
| 2 | **Event toasts over a dark field** ("DM sent", "Lead captured", "Link clicked") | Moto (seen) | ✅ Native to Pique's vocabulary; makes the hero feel live without claims | ✅ Same toasts, stacked in one column, 3 max, transform/opacity only | S |
| 3 | **Slot-machine / word-swap headline** ("Turn [comments → DMs → engagement] into [leads → conversations → customers]") | Linearity (seen) | ✅ Words straight from `brand.json` subhead | ✅ Per §1 "kinetic headline swap": own line, width from the longest word | S |
| 4 | **Scroll-filled statement text** (grey → white per word) | CRED (seen), Jitter (seen) | ✅ For the 4 problem lines or the solution sentence | ✅ Same effect, scrubbed by scroll; cheap (opacity per span) | S |
| 5 | **Pain list that lights up row by row** | Patch AI (seen), Cerebrium index (seen) | ✅ Problem section (4 pains) | ✅ Same, rows stacked; lime highlight passes down | S |
| 6 | **Proof as UI, not claims** (benchmark bars, terminal, counters) | Cerebrium (seen) | ⚠️ Only as the **Campaign Snapshot, labelled "sample"**: counters roll 0 → 1,248 / 1,103 / 312 / 189 | ✅ Counters play in view | S |
| 7 | **Flow assembles like a boot log** (Trigger → Keyword → DM → Lead, typed in) | Heron (seen) | ✅ "Create Flow" / "Simple creator workflows" | ✅ Vertical node list; same typing timeline per node | M |
| 8 | **Interactive mini-demo** (type a keyword, see the DM reply) | Heron drag demo (seen), CreatorFlow hero thread (seen) | ✅ A comment box: type "GUIDE" → the DM bubble fires (preview only, no backend) | ✅ Tap-to-type preset chips instead of free typing | M |
| 9 | **Glow stage with creative cards flying round a pinned line** | Linearity (seen) | ✅ Lime bloom (#c6f36b → #9fe03a) instead of orange; comment and Reel cards fly in | ⚠️ Fewer cards (4–6), 30–50 % travel, no blur filters on low-end phones | M |
| 10 | **Letter-scramble resolve on one word** ("growth.") | Edolus (seen) | ✅ For the lime word in the headline only | ✅ Same, about 600 ms; reduced-motion shows the final word | S |
| 11 | **Sticky waitlist pill + reward on joining** ("founding creator" card) | Grail (seen), Why Zero (Awwwards element) | ✅ Replaces social proof (`missing.md`) | ✅ Bottom pill within thumb reach, safe-area aware | S–M |
| 12 | **Feature cards, one micro-animation each** | Jitter (seen), Cerebrium Lottie (Awwwards element) | ✅ 6 features → 6 tiny loops in SVG (send arrow, bolt, users, link, bars, layers) | ✅ Play in view, one at a time | M |
| 13 | **Pixel / block wipe "There's a better way"** | Patch AI (seen) | ⚠️ Good problem → solution hinge; keep it lime-on-black, short | ✅ Cheap with clip-path | S |
| 14 | **Inline icons inside the headline** | Butter (seen) | ⚠️ Possible for "comments 💬, DMs ✈" in the subhead; risk of clutter | ⚠️ Wrap breaks on 390 px; test | S |
| 15 | **Gesture gate / hold to proceed** | Why Zero (seen) | ❌ A gate in front of a sales page costs signups | ❌ | — |
| 16 | **Full WebGL world / 3D globe / sound** | Edolus, Cerebrium globe, Igloo | ❌ No 3D assets exist; weight on Indian 4G; off-message for creators | ❌ §2 weight budget | L |
| 17 | **Testimonial marquee, user counts, partner badges** | ManyChat, LinkDM, Inrō, CreatorFlow | ❌ No such facts exist; partner status would be a false claim | — | — |

**Verdict.** Pique should own the **"live conversion" world**: a stark near-black page with one lime glow, where the product is the spectacle. The futuristic moves to own:
1. **Chaptered product world:** Engage → Capture → Convert as three pinned chapters around one phone. The comment arrives, the keyword lights up lime, the DM fires, the lead drops into the Snapshot (patterns 1, 6).
2. **Kinetic type:** a word-swap headline built from Pique's own subhead, a scramble-resolve on "growth.", and a scroll-filled problem statement (3, 10, 4).
3. **App-like transitions:** event toasts in the hero, a flow that assembles like a boot log, and a lime pixel-wipe hinge from problem to solution (2, 7, 13).
4. **Stark palette:** #0b0d0b-ish black, one lime accent, glass cards. Colour appears only where a conversion happens.
5. **Shoppable editorial → "joinable editorial":** a sticky waitlist pill on every chapter, and a founding-creator card as the reward (11).
Leave out WebGL worlds, sound, gesture gates and every leader-style trust claim. Clarity comes from the leaders (live DM thread first, 3 steps, ban-fear FAQ, ₹ pricing structure). The spectacle comes from the award sites. Pique needs both.

### Top 3 signature-moment candidates
| Rank | Moment | Built from | Phone translation | Cost |
|---|---|---|---|---|
| 1 | **"One comment, three chapters"**: pinned phone; a Reel comment "GUIDE" arrives → keyword glows lime → DM bubble with the freebie link → lead card drops and the Snapshot counters (sample) roll | Grail chapters + Vectr steps + CreatorFlow thread + Cerebrium proof | Inline phone per chapter, `playInView`, replay on tap; finished frame in reduced motion | M |
| 2 | **"Live wire" hero**: word-swap headline + "growth." scramble over a lime glow bloom, with event toasts (DM sent / Lead captured / Link clicked) rising round the phone | Linearity + Edolus + Moto | Same swap in its own line, 3 toasts in one column, glow as a static gradient with a slow transform drift | S–M |
| 3 | **"Build a flow"**: Trigger → Keyword → DM → Lead nodes type in like a boot log, then a tap-to-try keyword chip fires the reply | Heron boot log + drag demo | Vertical node list; preset keyword chips instead of a text box | M |
