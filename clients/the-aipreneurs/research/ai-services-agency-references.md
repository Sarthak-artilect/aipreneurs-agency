# AI Services Agency Web References: The AiPreneurs

Researched 2026-10-28. **12 references**: 10 with a verified Awwwards award (8 SOTD, 2 HM; Oryzo also shows SOTM), plus 2 award-less category/price peers. Each adjacent-category site is labelled. A **conversion benchmark** of 6 leaders follows. It re-checks `research/service-fit.md` (12 agencies), which this file extends and does not redo.

Category: premium AI services / automation agency for D2C, India + global (BRIEF A2, A5). Traffic: Instagram / LinkedIn + paid ads, mostly phones (B2).

**How each claim was checked**
- **Award / feature claims** come from each site's Awwwards page (fetched 2026-10-28): date, studio, stack, tags, highlighted elements. Awwwards names elements but does not describe them, so on-screen behaviour is **unverified unless marked "seen live"** (WebFetch of the live page) or **"in HTML"** (plain `curl` + grep of the served HTML).
- **Live check** = HTTP status from plain `curl -L` on 2026-10-28 (08:0x UTC), one request at a time, 1 s apart. No login, no gating bypassed. 429 / 403 = blocked: only the award page counts as verified.
- **Prices**: only where the page prints them. Agency stats are **their own claims**, never ours.
- **BRIEF E6 (sites the owner loves / hates) = `need`**: not answered, so there are no owner picks to include or reject. Ask in the direction review (see the end of this file).

---

## At a glance

| # | Site | Country | Tier / type | Award (verified) | Signature futuristic move | Hero | Services | Contact | Live |
|---|---|---|---|---|---|:-:|:-:|:-:|:-:|
| 1 | **Heron AI** | US/AU | AI agent product | SOTD 12 Oct 2026 | Agent loop **Observe · Advise · Act · Learn** + "only acts when you say so" | ● | ● | | 200 |
| 2 | **Cerebrium** | — | AI infra (voice agents) | SOTD 10 Sep 2026 | WebGL globe with force field; tabbed proof visuals | ● | ● | | 200 |
| 3 | **Emotion Agency** | UA | Premium digital agency | SOTD 22 Oct 2026 | WebGL particle scenes + **sentence-style brief form** | ● | ● | ● | 200 |
| 4 | **Neutomni** | — | Webflow studio (services) | SOTD 13 Oct 2026 | Animated process + tear-off "ticket" packages, calendar CTA | ● | ● | ● | 200 |
| 5 | **Razorpay Sprint 26** | **IN** | Fintech launch (AI-native) | SOTD 26 May 2026 | Numbered chapters + **named agents** as cards, incl. a D2C chapter | ● | ● | | 200 |
| 6 | **Elva** (by Lazarev) | — | AI app (adjacent: consumer AI) | SOTD 15 Jun 2026 | Animated **glass-blob AI persona** with behavioural states | ● | | | 200 |
| 7 | **The Shape of Intelligence** | — | AI exhibition (adjacent: editorial) | HM 26 Sep 2026 | Drag-to-reshape sculpture; ray-marched type; 8 chapters | ● | | | 200 |
| 8 | **Oryzo AI** | — | Parody product story (adjacent: tech demo) | SOTD 13 Apr 2026 (also SOTM Apr) | Cinematic 3D→2D→3D transitions, footer particles | ● | | | 200 |
| 9 | **Fourmula AI** | — | Generative visuals (adjacent to **Create**) | SOTD 2 May 2026 | Dynamic hero with category tabs; output grids | ● | ● | | 200 |
| 10 | **Indicium AI** | Global | **AI consultancy (price peer)** | HM 9 Mar 2026 | Minimal WebGL + 4 lifecycle service stages | ● | ● | ● | 200 |
| 11 | **Lazarev.agency** | US | **Premium AI product agency (price peer)** | Elva SOTD (#6); own counts self-reported | Engagement "programs" + qualified contact form + reply-time line | ● | ● | ● | 200 |
| 12 | **Wallaroo Media** | US | **AI-native D2C agency (price + category peer)** | none found | Free AI brand audit as the only CTA; "Ask ChatGPT/Perplexity" buttons | ● | ● | ● | 200 |

**Price-peer flag:** **Indicium AI** (AI services consultancy, enterprise), **Lazarev.agency** (premium AI agency, from a Cal/contact session) and **Wallaroo Media** (AI-native D2C agency, free 30-min audit) are closest to The AiPreneurs' premium, price-on-request services. **Neutomni** is the closest small-studio peer and the only one that prints prices (from $2,500).
**Indian site:** **Razorpay Sprint 26** (Razorpay Design, in-house). Its footer line reads "AI-native fintech. Built from India. For the world." (seen live). That is the same India-to-global stance as this brief.

---

## Reference cards

### 1. Heron AI: AI agent inside design tools
- **URL:** https://heronaiapp.com/ · AI agent product (architecture tools) · no prices.
- **Award:** Awwwards **SOTD 12 Oct 2026** (7.7), Dev 7.01. Credits: Bearplus, Kenny Ho. Stack: GSAP, Webflow, Canvas API. Palette: **#F15534 orange on #282828 charcoal**.
- **Moves worth learning**
  1. **The agent's job as a 4-step loop: Observe · Advise · Act · Learn.** The subhead says it "proposes solutions. Upon approval, it edits automatically", and the page says it "only acts when you say so" (seen live). This is the clearest answer on any award site to "will AI really work / will it go rogue?".
  2. **Interactive proof of competence:** "Click and drag your mouse to see violations": callouts appear on a plan (seen live). The page shows the agent working rather than describing it.
  3. Four "problem" cards (Manual · Disjointed · Blind · Slow) before the product (seen live). It names the pain in one word each.
- **Watch out:** a numbered 001–010 "initialize" preloader (seen live) and a dashboard mock with illustrative numbers ("16.8 hours saved"). **We must not show invented numbers**, even in mocks.
- **Informs:** hero sub-visual, "how it works", objection block.
- **Source:** https://www.awwwards.com/sites/heron-ai · live 200 · GSAP + Lenis in HTML.

### 2. Cerebrium: real-time AI infrastructure
- **URL:** https://cerebrium.ai/ · AI infra (voice agents, LLMs) · pricing on a separate page.
- **Award:** **SOTD 10 Sep 2026** (7.39), Dev 7.5. Tools: GSAP, Three.js, Cinema 4D. Palette **#172B76 / #902177**. Elements: Interactive WebGL Globe with Force Field, Lottie feature animations, Transparent Pricing Calculator.
- **Moves:** (1) Hero = plain-words offer + **two CTAs ("Try it now" / "Book a demo")** + a video with "Click and hold" cue (seen live). (2) **"Why" as 4 tabs, each with a technical visual** (terminal mock, latency comparison, observability charts) (seen live). This is "technical" tone done visually. (3) Security/compliance cards right after the proof.
- **Informs:** pillar detail visuals (terminal / flow mocks for Automate, Converse).
- **Source:** https://www.awwwards.com/sites/cerebrium · live 200 · Lenis + Lottie in HTML.

### 3. Emotion Agency: premium digital agency (price-adjacent)
- **URL:** https://emotion-agency.com/ · Ukraine · premium studio (contact form budget floor "<$15,000").
- **Award:** **SOTD 22 Oct 2026** (7.56), Dev 7.36. Stack: GSAP, Three.js, Nuxt. Palette: **one colour, #9047FF**. Elements: WebGL Scene Scroll, WebGL Particles Mouse Interaction, **AI Interaction (Contact)**, WebGL Grid Shift Transition, Dark Theme.
- **Moves**
  1. **Sentence-completion brief:** "I'm building… / My budget is… / My name is… / Reach me at…", with chip options including "not sure, let's talk", plus "We respond within 24 hours" (seen live on /contact). It turns a form into a conversation.
  2. **Settings menu: Sound · Dark mode · Quality** toggles (seen live). The visitor controls motion cost.
  3. One-colour accent on dark. The services list (12 items) sits behind a 4-idea manifesto (seen live).
- **Unverified:** the "AI Interaction" element. The fetched /contact is a static form, so it may be client-side only.
- **Informs:** the WhatsApp prefill builder, motion toggle, accent discipline.
- **Source:** https://www.awwwards.com/sites/emotion-agency-1 · live 200 · WebGL/canvas + Calendly strings in HTML.

### 4. Neutomni: Webflow studio (services, small-studio peer)
- **URL:** https://neutomni.com/ · studio · **prices shown**: Essentials from $2,500, Growth from $5,000, Enterprise from $8,000 (seen live).
- **Award:** **SOTD 13 Oct 2026** (7.38), Dev 7.12. Stack: Webflow, GSAP. Palette **#CF1830 / #FFFFFF**. Elements: CTA animation, Pricing animation, Process animation, Interactive desktop (About).
- **Moves:** (1) **Nav ends in "Book a call"; every package says "Schedule Free Call"**, and almost every CTA goes to one calendar link (seen live). (2) **Process as 4 numbered steps** with an "A → B" graphic (seen live). (3) Packages as **tear-off tickets** with reference codes, and FAQ styled as a "FAQ.md" file (seen live). The playful object treatment adds no copy weight.
- **Informs:** CTA repetition, the 4-step funnel strip, the FAQ.
- **Source:** https://www.awwwards.com/sites/neutomni · live 200 · GSAP (75) + Lenis + Lottie in HTML.

### 5. Razorpay Sprint 26 (India)
- **URL:** https://razorpay.com/sprint/26 · India · fintech launch microsite, "AI-native payments".
- **Award:** **SOTD 26 May 2026** (7.42). Jury: Design 7.25 · Usability 7.21 · **Creativity 8.1** · Content 7.4. Tools: Webflow, Three.js, WebGL. Palette **#0039FF / #151515**.
- **Moves**
  1. **Six numbered chapters** (01 Agentic Stack … 04 D2C … 06 Business Banking) with "SCROLL TO SEE 100+ UPDATES" (seen live). A huge catalogue becomes a guided index.
  2. **Agents named like products:** "RTO Shielder Agent", "Subscription Recovery Agent", "Dispute Auto-Responder" (seen live), each a card with one line. It makes AI concrete and D2C-specific.
  3. One CTA everywhere ("GET ACCESS") and a closing line with an India-to-world stance (seen live).
- **Informs:** the 5-pillar chapter structure; naming each "also" item as a concrete job.
- **Source:** https://www.awwwards.com/sites/razorpay-sprint-26 · live 200 · 43 `<canvas>` + GSAP in HTML (heavy; see synthesis).

### 6. Elva by Lazarev (adjacent: consumer AI app)
- **URL:** https://elva-labs.com/ → redirects to https://elvalabs.ai/ · AI video editor app.
- **Award:** **SOTD 15 Jun 2026** (7.43), Dev 7.05. Creator: Lazarev. Stack: WebGL, GSAP, Three.js. Tags: **Single page**, Forms and Input. Awwwards text: "animated **glass-blob persona** with many behavioral states, agentic UX".
- **Moves:** (1) **The AI as a character with states** (idle, listening, working): per Awwwards, not seen in the text fetch. (2) "It's easier than you think" **4-step flow** (seen live). (3) A single-page structure.
- **Fails on phones:** the live page asks visitors to view it **on desktop** for the full experience (seen live). Our traffic is phones, so we must never do this.
- **Informs:** a small "agent orb" signature (synthesis #7).
- **Source:** https://www.awwwards.com/sites/elva · live 200 (after redirect).

### 7. The Shape of Intelligence (adjacent: AI editorial / exhibition)
- **URL:** https://shapeofintelligence.com/ · interactive AI history.
- **Award:** **HM 26 Sep 2026**. Stack: Blender, WebGL, Three.js. Palette **#234ae8 / #f2f4f1**. Elements: Continuum, Anamorph, **Refractive Language (ray-marched typography)**, Decision Loom.
- **Moves:** (1) "Drag to reshape ↔" a sculpture with modes **Rules · Learning · Context** (seen live). The visitor feels the idea instead of reading it. (2) "Chapters 01 / 08" counter and index (seen live). (3) **"Sound off · Motion on" toggles** (seen live), plus mobile `.webp` variants referenced.
- **Informs:** a hero "shape" that resolves from chaos (manual work) into order (a workflow); the chapter counter.
- **Source:** https://www.awwwards.com/sites/the-shape-of-intelligence · live 200.

### 8. Oryzo AI by Lusion (adjacent: tech demo / parody product)
- **URL:** https://oryzo.ai/ · a "cinematic product story" about a cork coaster.
- **Award:** **SOTD 13 Apr 2026** (7.86), Dev 7.87; the Lusion profile lists **SOTM Apr 2026**. Stack: WebGL, GSAP, Three.js. Palette **#100904 / #FF8539**. Elements: 3D → 2D → 3D Transition, Footer Interactive Particles, Intro Interaction.
- **Moves:** (1) Premium "AI product" tone on an **ordinary object**, which shows that the craft carries the premium feel, not the claim. (2) An interactive particle footer, where the last screen is a reward. Behaviour unverified.
- **Informs:** footer CTA band (a particle field that gathers into the »» mark: our build, not theirs).
- **Source:** https://www.awwwards.com/sites/oryzo-ai · live 200 · 6 `<canvas>` in HTML.

### 9. Fourmula AI (adjacent: generative visuals, maps to the **Create** pillar)
- **URL:** https://fourmula.ai/ · AI photoshoot / product shots / video for e-commerce.
- **Award:** **SOTD 2 May 2026** (7.27), by Fourmeta Agency. Stack: Webflow, GSAP. Palette **#020108 / #FF6B02**. Elements: dynamic hero, seamless scroll, interactive footer, loading animation.
- **Moves:** (1) **Hero tabs by output** (PDPs · UGC · Lifestyle · Ads · Stories) with an "Upload or drop your assets" prompt (seen live). (2) **4-step "idea to assets"** (seen live). (3) "Get started" repeated after every section (seen live).
- **Informs:** Create pillar card (tabs of *generated* sample outputs, labelled as samples, not client work).
- **Source:** https://www.awwwards.com/sites/fourmula-ai · live 200.

### 10. Indicium AI: AI consultancy (price peer)
- **URL:** https://indicium.ai/ · global AI-native consultancy (Indicium + Mesh-AI merger) · no prices.
- **Award:** **HM 9 Mar 2026**, by Justified Studio. Stack: Webflow, WebGL. Tags: Minimal, Flat Design, Interaction Design.
- **Moves:** (1) Hero "Enterprise AI, Delivered" with **"Talk to an Expert" + "Explore Our Solutions"** (seen live). (2) **Services as 4 lifecycle stages**: Strategy & Vision · Design & Build · Literacy & Enablement · Enhance & Operate (seen live). Verb-led groups, the same idea as our 5 pillars. (3) **Partner ecosystem row** (Anthropic, Databricks, AWS, Microsoft) (seen live). For us this is valid only for tools we really use, framed as "built on", never as a partnership without evidence.
- **Informs:** pillar naming, the "built on" tool row (needs client confirmation).
- **Source:** https://www.awwwards.com/sites/indicium-ai · live 200.

### 11. Lazarev.agency: premium AI product agency (price peer)
- **URL:** https://www.lazarev.agency/ · US (SF / Mountain View) · no prices.
- **Award:** Elva SOTD 15 Jun 2026 is credited to Lazarev (verified, #6). The site's own "Awwwards x16 · FWA x5 · 140+ awards" is **self-reported, unverified**.
- **Moves:** (1) **"Book a session"** under the hero, repeated through the page (seen live). (2) **"Four ways teams work with us"**: engagement programs with outcomes + deliverables (seen live). (3) **Qualified form**: name, role, business email, service (chips), optional idea + file, and **"responds within one business day"** (seen live). (4) FAQ covers pricing *approach* without prices (seen live).
- **Informs:** the Call → Audit → Pilot → Run strip, FAQ, success-state wording.
- **Source:** live 200 (WebFetch + HTML: video, canvas, `prefers-reduced-motion`).

### 12. Wallaroo Media: AI-native D2C agency (category + price peer, no award)
- **URL:** https://wallaroomedia.com/ · US · no prices.
- **Award:** none found. It is included as the closest **offer twin** (free AI audit for e-commerce).
- **Moves:** (1) **"Book Your Free AI Brand Audit"** in the header, hero and closing section: one CTA (seen live). (2) **"Work with us if / Not for you if"** qualifier list (seen live). It is an honest fit filter. (3) **"Ask ChatGPT / Perplexity / Google AI"** buttons open prefilled queries about the brand (seen live). This is an AEO-era trust move.
- **Informs:** the CTA label pattern, the fit filter, a later AEO move (once the brand exists in AI answers).
- **Source:** live 200 · `<canvas>` + Lenis in HTML.

### Considered and excluded
| Site | Award | Why excluded |
|---|---|---|
| Spur Intelligence (spur.us) | HM 13 Jul 2026 (verified) | Live check **429** (rate-limited), so it can't be verified live. Security niche. Its lime #CEFF00 sits too close to our mint/green (twin risk). |
| Cleo AI (web.meetcleo.com) | SOTD 23 May 2026 (verified) | Live check **403** (blocks bots). Consumer fintech tone (playful), off-tone. |
| Armory AI Agency (armory.framer.ai) | HM 10 Jun 2026 (verified) | A Framer **template** for AI agencies, not a business. Copying a template breaks the "never copy" rule. |
| Creative Marketing AI (peachweb) | HM 19 Jun 2026 (verified) | A no-code builder's demo page, no real offer to learn the ask from. |
| AI in Design Report 2026 | SOTD 26 Aug 2026 (verified) | Editorial report. Its moves (charts, chapters) are covered better by #5 and #7. |
| TRIONN (IN agency) | HM 26 Jan 2024 (Awwwards page; a search snippet claimed SOTD Jul 2026, not confirmed) | Verified award is older than 2 years. Razorpay is the stronger and current Indian reference. |
| Elva "desktop-only" pattern | — | Kept as #6 for the persona, but its desktop-only gating is a named anti-pattern. |

### From `library/references/` (technique sources, not award claims)
| Library | Item | Live 2026-10-28 | What we take |
|---|---|:-:|---|
| motionsites | `bloom-ai-hero` (free), `neuralyn-hero` (free), `liquid-glass-agency` (gated) · techniques #1, #2, #3, #11, #13 | 200 | AI video loop with locked camera + rAF fade seam, a few liquid-glass pills, glass bento cards, particle band between sections. We use the technique, never the prompt or video. |
| recent-design | Shopify Editions Spring '26: "black canvas with drifting **green particle field** (WebGL)" | 200 | The closest live proof that a dark + green particle field reads "tech, premium". It is a direct cousin of the TAPS green glow. |
| recent-design | Mintlify, Aside (AI category) | Mintlify 200 | Not reviewed further (no notable moves in the catalogue). |
| motion-dev | Verdict: GSAP + ScrollTrigger + Lenis by default; CSS scroll-driven for simple reveals; `motion/mini` 7.7 KB alternative | — | Single page with no Shopify port, so CSS scroll-driven + a small JS budget is enough (see verdict). |
| v0 | folder is **empty** | — | Nothing to cite. |
| refero | robots disallows our agent; manual only | — | Accent sanity check is Sarthak's manual step. |

**Accent-colour evidence (for stage 5, not a decision):** the award AI sites each use **one** accent on near-black. Orange is used by 3 of them (Heron #F15534, Fourmula #FF6B02, Oryzo #FF8539), violet by Emotion (#9047FF), electric blue by Razorpay (#0039FF) and Shape (#234ae8), and lime by Spur (#CEFF00). Against TAPS green #007049 / mint #B7E2C7, **lime and teal would read as twins**. A warm orange/amber or electric blue/violet reads as a sibling.

---

## Conversion benchmark (category leaders: they teach the ask, not the look)

Re-checked live 2026-10-28 (all 200). Extends `research/service-fit.md` §1.

| # | Site | Above the fold (what · for whom · CTA) | Proof placement | Service essentials | Forms / contact path | Mobile CTA | Learn |
|---|---|---|---|---|---|---|---|
| 1 | **Wallaroo Media** (US) | "The AI-Native Agency for eCommerce." · eCommerce brands · **"Book Your Free AI Brand Audit"** + "See How It Works" | Logo carousel (~20) + partner badges + "5.0 on Clutch" **in the first screen** | 3 numbered service cards (Ads · Email/SMS · SEO), 4-stage method, "Other agencies vs us" | Every CTA → /get-started; 30-min audit; "No contracts. No pitch deck." under the CTA; an exit-style audit modal | Header CTA; sticky/fixed in HTML (6 `sticky`). Behaviour unverified | **Same offer, same label shape.** Fit filter "Work with us if / Not for you if". Risk-reducer line under the CTA (ours must be a sourced fact). |
| 2 | **LeftClick** (global) | "The definitive AI growth partner for fast-moving B2B companies." · **"Let's talk"** | 4 stats + logo strip **above the fold**; team bios + case cards lower | 5 services; price **ranges** ("start at $5K, most $10K–50K"); 4-step process **free audit → proposal → project → ongoing** | Straight to **cal.com 30-min** (7 links in HTML); no form | Header "Let's talk"; no sticky bar seen | **The 4-step funnel strip** (matches our Call → Audit → Pilot → Run). Booking with zero form fields. |
| 3 | **Tech it!** (India) | "Turn your traffic into Predictable Revenue" · D2C · **"Get a CRO Audit →"** | ~15 logos **directly under the hero**; case cards + 3 founder testimonials lower | 4 outcome pillars; "built by ex-operators"; founder credentials with ex-employer logos | **CTA = wa.me with prefilled text** ("Hello, Get A CRO Audit"); no form; 4 `wa.me` links | WhatsApp is the mobile path; `sticky` in HTML. Floating button unverified | **Closest Indian twin of our WhatsApp stand-in.** Operator credentials as trust. Gap: CTA only in the hero. We repeat ours. |
| 4 | **Lazarev.agency** (US, premium) | "Digital product design agency for AI & B2B products." · **"Book a session"** under hero stats | Stats + 8 logos in the hero; awards, metrics, 2 testimonials spread down the page | "Four ways teams work with us": programs with outcomes + deliverables; 7-step process; FAQ incl. pricing approach | Contact form: name · role · email · service chips · idea (optional) · file; **"responds within one business day"** | Header "Let's talk"; `position:fixed` in HTML | **Success-state promise** (reply time). We need C3 from the owner. Programs = packaging without prices. |
| 5 | **Neutomni** (studio, SOTD) | "We build websites for people who care as much as we do." · **"Book a call"** in nav | Case studies, then 5 named testimonials with dates, then Clutch link | 4-step process, 3 priced packages, team bios, FAQ | Every CTA → **one Google Calendar link**; email secondary | Nav CTA; `sticky` (16) in HTML | **One destination for every CTA.** Swap it in one place (`client.json`) when the calendar exists. |
| 6 | **imisofts** (UAE) — *anti-pattern* | "Ship AI automation and growth systems that actually generate revenue" · **"Get Free AI Audit →"** | Stat wall in the hero (500+ projects, $2M+ pipeline…); tool-vendor logos posing as proof | 17 services in 3 groups; fixed stacks $19,999–34,999 | Audit form ("30 seconds") + wa.me + cal.com | `position:fixed` in HTML | **What not to do:** "First results in 14 days guaranteed", "3–5x ROAS", conflicting counts (500+ vs 200+). Our calm, no-guarantee tone is the differentiator. |

**Benchmark read-out**
| Ask element | Leaders' norm | For The AiPreneurs |
|---|---|---|
| CTA label | Verb + free + noun ("Book your free AI brand audit", "Get a CRO audit") | "Book a free call" (owner) + sub "Free AI growth audit · 30 min · leave with an action plan" |
| CTA destination | One destination, many buttons (Neutomni, LeftClick) | One `wa.me` prefilled link from `client.json`, later swapped for the calendar |
| Proof in first screen | 5 of 6 show logos/stats above the fold | We have none. Use **team credentials** in the hero (Rohit Khatri, Senior PM at Microsoft (Xbox) · team from a ₹200 Cr+ D2C brand) + a visible `[needs client input]` proof slot below |
| Fit / objection | "Not for you if" (Wallaroo), fixed-scope (LeftClick) | Answer "Will AI really work for our business?" next to the CTA. The call is where fit is decided. |
| After-click promise | "Responds within one business day" (Lazarev), "within 24 hours" (Emotion) | Reply time = `[needs client input]` (BRIEF C3) |
| Form | None, or 4–6 fields with chips | No form: **chips that build the WhatsApp message** (Emotion's sentence form → prefill) |

---

## Live-check log (2026-10-28, plain curl, sequential)

| URL | Status | Notes |
|---|:-:|---|
| heronaiapp.com | 200 | WebFetch content ✔ |
| cerebrium.ai | 200 | WebFetch content ✔ |
| emotion-agency.com (+ /contact) | 200 | WebFetch content ✔ |
| neutomni.com | 200 | WebFetch content ✔ |
| razorpay.com/sprint/26 | 200 | WebFetch content ✔ |
| elva-labs.com → elvalabs.ai | 200 | redirect; WebFetch content ✔ |
| shapeofintelligence.com | 200 | WebFetch content ✔ |
| oryzo.ai | 200 | HTML only |
| fourmula.ai | 200 | WebFetch content ✔ |
| indicium.ai | 200 | WebFetch content ✔ |
| lazarev.agency | 200 | WebFetch content ✔ |
| wallaroomedia.com · leftclick.ai · trytechit.co · imisofts.com | 200 | WebFetch content ✔ |
| morningside.ai · commonthreadco.com · socialbeat.in | 200 | status only (covered in service-fit.md) |
| spur.us | **429** | excluded |
| web.meetcleo.com | **403** | excluded |
| armory.framer.ai · creativemarketing.peachweb.io · stateofaidesign.com | 200 | excluded (see table) |
| shopify.com/editions/spring2026 · mintlify.com · motionsites.ai | 200 | library cross-check |

---

## Synthesis: recurring patterns

| # | Pattern | Seen in | Fit on mobile for The AiPreneurs |
|---|---|---|---|
| 1 | **Agent loop with an approval gate** (named steps, "acts only when you say so") | Heron (Observe·Advise·Act·Learn), Elva (4 steps), Razorpay (agent flows) | ✅ The single best answer to "Will AI really work for our business?". Shows the person in the loop. A 4-node SVG/CSS diagram, ~0 KB JS. Step names must come from the owner/copywriter, not from Heron. |
| 2 | **Dark canvas + one luminous field** (particles, globe, glow) | Cerebrium, Emotion, Oryzo, Razorpay, Shopify Editions Spring '26 (green particles) | ✅ with limits. TAPS already owns dark green glow. On phones use a **poster-first generated video loop (≤1.5 MB 720p)** or a ≤2k-particle canvas started after LCP, paused off-screen, skipped on Save-Data / reduced motion. ❌ for full Three.js scenes (Razorpay's 43 canvases) on Indian 4G mid-range Android. |
| 3 | **Numbered chapters / index** ("01 / 08", 01–06) | Razorpay, Shape of Intelligence, Wallaroo (01–03) | ✅ Map to **01 Automate · 02 Converse · 03 Build · 04 Grow · 05 Create**. Vertical stack or scroll-snap rail on phones (no pinned horizontal travel < 768 px). |
| 4 | **Jobs named like products** (one-line cards: "RTO Shielder Agent") | Razorpay, Fourmula (output tabs) | ✅ Turns each pillar's "also" items into concrete jobs. Wording only from service-fit.md / source, with no invented capabilities or numbers. |
| 5 | **AI persona with states** (glass blob: idle / listening / working) | Elva | ⚠️ A small »»-derived "agent orb" in mint/green that changes state per section is a cheap signature (CSS/SVG or one Lottie). Never a full-screen WebGL creature, and never desktop-only. |
| 6 | **Drag / click to make the AI act** | Heron (click violations), Shape (drag to reshape) | ⚠️ Drag fights scroll on phones. Use **tap-to-advance** (e.g. tap "manual" and watch it become an automated flow). Keep it below the hero so it never delays the CTA. |
| 7 | **Sentence-style brief with chips** | Emotion ("I'm building… / not sure, let's talk"), Lazarev (service chips) | ✅ Becomes the **WhatsApp prefill builder**: 2 taps (what you run · what hurts) → the prefilled `wa.me` text. Zero fields, thumb-sized. |
| 8 | **Motion / sound / quality toggles** | Emotion, Shape | ✅ Motion toggle only (honours `prefers-reduced-motion`). ❌ Sound: paid-social visitors are on mute in public. |
| 9 | **Preloader with % counter** | Heron, Emotion, Elva, Oryzo, Fourmula | ❌ Delays the headline and CTA for 3-second paid traffic. Hero text must be in the HTML at first paint. |
| 10 | **One accent on near-black** | Heron, Fourmula, Oryzo (orange), Emotion (violet), Razorpay (blue) | ✅ Supports "TAPS + ONE agency accent". Avoid lime/teal (twin of mint). See the accent evidence above. |
| 11 | **4-step funnel strip** | LeftClick, Neutomni, Fourmula, Elva | ✅ Call → Audit → Pilot → Run (service-fit.md §5), prices "on request". |
| 12 | **Technical visuals as proof of competence** (terminal, flow, chart mocks) | Cerebrium, Heron dashboard | ⚠️ Yes for the "technical" tone, but mocks must show **no numbers** or labelled sample data only. Heron's "16.8 hours saved" style is forbidden for us. |
| 13 | **Logo wall / stat wall above the fold** | Wallaroo, LeftClick, Tech it!, Lazarev, imisofts | ❌ We have no evidence files. Use team credentials + a visible `[needs client input]` slot. Never vendor logos posing as clients (imisofts). |
| 14 | **Fit filter: "for you if / not for you if"** | Wallaroo | ✅ Calm and honest. It answers the objection and the breadth doubt. Items need owner sign-off. |
| 15 | **"Ask ChatGPT about us" buttons** | Wallaroo | ⚠️ Later. Useless until the agency appears in AI answers (SEO/AEO side track). |
| 16 | **Desktop-only "full experience"** | Elva | ❌ Our audience is on phones. |

**Verdict**

- **Futuristic moves to own (pick these, build our own):**
  1. **The agent loop with a human gate as the visual system** (#1). A glowing 4-node flow in TAPS green that recurs in the hero sub-visual, "how the audit works" and each pillar. Futuristic *and* it answers the top objection.
  2. **One generated hero field** (#2). A dark canvas where scattered "manual work" particles resolve into the »» chevron or a clean flow line. Poster-first video loop on phones, canvas upgrade on fast desktops only. One accent colour (#10) marks the moment of "automated".
  3. **The "agent orb" persona** (#5). A small orb from the »» mark that idles, listens and works as you scroll the 5 numbered pillar chapters (#3), with jobs named like products (#4).
  4. **Tap-to-transform demo** (#6) below the fold, plus a motion toggle (#8).
- **Conversion moves to adopt:**
  1. Wallaroo's offer shape: "Book a free call" with "Free AI growth audit · 30 min · action plan" in the header, hero, after every proof block and in the footer. **One destination** (the `wa.me` prefill from `client.json`), as at Neutomni/LeftClick.
  2. **The WhatsApp prefill builder** (#7, Tech it! + Emotion): 2 chips → complete message → send.
  3. **Team credentials in the first screen** (exact source lines only), with a `[needs client input]` proof slot directly below.
  4. **The objection line next to the CTA**, plus a "for you if / not for you if" fit list (#14).
  5. **The 4-step funnel strip** (#11) and a reply-time line in the success copy once BRIEF C3 is answered.
  6. A sticky bottom CTA bar on phones that hides while the hero CTA is on screen and over the footer.
- **Leave out:** preloaders (#9), sound, full Three.js scenes and drag gestures on phones, logo/stat walls without evidence, priced tickets (prices are on request), any number inside mocks, hype or guarantee lines (imisofts), desktop-only gating. Budget: LCP = HTML headline + poster ≤ 2.5 s on 4G, hero video ≤ 1.5 MB loaded on idle, total JS ≤ ~50 KB gz (CSS scroll-driven reveals + small motion kit, per motion-dev).

**Open for the owner (short options):** BRIEF E6 is empty. Pick the 1–2 that feel most like "us": **Heron** (calm, technical, orange accent) · **Emotion** (dark, particles, violet) · **Razorpay Sprint** (Indian, chapters, blue) · **Cerebrium** (infra-technical). Pick 1 that feels wrong: **Oryzo** · **Neutomni** · **Fourmula**.
