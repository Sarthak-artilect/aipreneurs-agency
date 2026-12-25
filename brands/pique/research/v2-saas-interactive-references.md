# SaaS + Interactive-Demo Web References: Pique pitch, V2 (stage 4, round 2)

Researched **2026-11-11** (local session, live fetches allowed). Brief: `research/V2-RESEARCH-PLAN.md`.
**25 sites checked**: Lane A 9 award references (+2 award-verified but not viewable, +1 dead) · Lane B 9 interactive heroes operated by hand · Lane C 2 creator price peers (1 Indian) · Lane D 6 category leaders re-checked.
None of the 13 V1 references is reused. V1 file stays at `research/saas-creator-tools-references.md`.

**How each claim was checked**
- **Award claims** come from each site's Awwwards page, fetched 2026-11-11: award type, date, studio, score, tags, jury description. Candidates were found by paging the Awwwards Sites of the Day archive (744 SOTDs, 27 Oct 2024 to 11 Nov 2026) and filtering for Startups / Mobile & Apps / Technology. Awwwards names elements but does not describe behaviour.
- **Live check** = `curl -L` HTTP status (2026-11-11), then a real-browser pass (Playwright + Chrome) at **1440×900** and an emulated phone at **390×844** (iPhone UA, touch): 6 frames each, scrolled ~0.9 screen per frame. Filmstrips: `research/live-checks/v2/<name>_d.jpg` (desktop) and `<name>_m.jpg` (phone). Moves marked **seen** were seen in those frames or in the rendered page text; everything else is marked **unverified**.
- **Lane B** heroes were **operated**: a script typed, drew, tapped or clicked the hero control the way a visitor would (no sign-up, no form submission), then took a before | after frame at both sizes: `<name>-play_d.jpg` / `<name>-play_m.jpg`. "Payoff" = time from the action to a visible result, measured in that run.
- **Prices** come from each tool's own `/pricing` page as served on 2026-11-11.
- **Pique's facts** come from `source/brand.json` only. Nothing below is a Pique fact. Learn the pattern, never copy layout, art, copy or code.

---

## At a glance

| # | Site | Lane | Award (verified on Awwwards) | Palette | Live 11 Nov 2026 | Signature move |
|---|---|:-:|---|---|:-:|---|
| A1 | **Telescope** (recommendations app, beta) | A | SOTD 15 Jul 2025 · 7.75 | **Light** (warm off-white, lime pill CTA) | 200 ✔ | Floating photo cloud → **one real person fills the screen** → word-by-word text fill |
| A2 | **Razorpay Sprint 26** 🇮🇳 | A | SOTD 26 May 2026 · 7.42 | **Colour** (electric blue + white) | 200 ✔ | **Chaptered 3D world**: numbered chapters 01–06, "100+ scroll and click triggered interactions" |
| A3 | **Micro** (email + CRM + AI agent) | A | SOTD 1 Jun 2025 · 7.30 | **Light** (white, black serif) | 200 ✔ | Real app UI as the hero, **mascot** inside the headline, "Micro takes action when you ask" chat panel |
| A4 | **Adaline** (AI agent ops) | A | SOTD 31 Jul 2025 · 7.35 | **Light** (cream + painted landscapes) | 200 ✔ | **ASCII/character-noise** field beside the headline; product UI floats over painted scenery |
| A5 | **Slush** (wallet app) | A | SOTD 8 Jan 2026 · 7.34 | **Colour** (sky blue, yellow, purple) | 200 ✔ | **Giant condensed type** + sticker-like 3D objects; screen-by-screen poster rhythm |
| A6 | **Wembi** (AI digital twin) | A | SOTD 1 Jul 2026 · 7.49 | **Colour** (pastel teal + lime) | 200 ✔ | **Outline-to-fill display type**, numbered N°001 chapters, soft 3D forms |
| A7 | **Microsoft AI (MAI)** | A | SOTD 30 Nov 2025 · 7.16 | **Light** (cream + painterly gradients) | 200 ✔ | Painted-gradient hero, **model cards with tiny illustrated icons**, accessibility-mode toggle |
| A8 | **Cyera AI Guardian** | A + B | SOTD 11 Nov 2026 · 7.52 | **Colour** (purple + lime) | 200 ✔ | **"Begin Your Mission"**: the visitor pilots a vessel through 3 planets of mini-games |
| A9 | **Elva** (AI video editor for phones) | A + B | SOTD 15 Jun 2026 · 7.43 | Dark (photo-warm) | 200 ✔ (domain moved to elvalabs.ai) | Blurred giant headline behind a **phone UI that changes per chapter**; "Try Yourself" pill |
| — | Jeton (wallet) | A | SOTD 27 Jan 2025 · 7.55 | Colour (coral) | 200, **content behind a regulatory modal** | Not viewable without accepting a legal notice; not bypassed |
| — | Cleo AI (money app) | A | SOTD 23 May 2026 · 7.23 | unverified | curl **403**; browser shows **"500. Something went wrong"** | Not viewable on research date |
| B1 | **Sonner** (toast component) | B | none | Light | 200 ✔ | **Tap a button → a toast flies in** (8 types to fire) |
| B2 | **tldraw** | B | none | Light | 200 ✔ | Landing **is** the canvas: draw in the first second |
| B3 | **Linktree** | B | none | **Colour** (lime + forest green) | 200 ✔ | **Type your name into `linktr.ee/____`**: your own URL in the hero |
| B4 | **remove.bg** | B | none | Light | 200 ✔ | **Tap a sample image → result**, no upload, no account |
| B5 | **Lovable** | B | none | Light + colour gradient | 200 (curl 403, browser 200) | **Prompt box is the hero**; placeholder types itself ("Ask Lovable to create a landing page for my…") |
| B6 | **Dub** | B | none | Light | 200 ✔ | Tabbed **live product UI with a moving cursor** under the headline |
| B7 | **Cal.com** | B | none | Light | 200 ✔ | **Live widgets inside the headline** ("Intro call 30m → Booked") |
| B8 | Cyera (A8) / Elva (A9) | B | see A | | | Mission game / "Try Yourself" quiz |
| — | Coolors generator | B | none | — | **403** curl and browser (bot wall) | Blocked; not bypassed |
| C1 | **Topmate** 🇮🇳 | C | none | **Colour** (peach + black, lime CTA) | 200 ✔ | **DM → booking thread in the hero** in ₹: "Hi, how do I book a call with you?" → "Booking confirmed" |
| C2 | **Flim** (AI visual library for creatives) | C | SOTD 11 Dec 2025 · 7.26 | **Light + colour** (white grid, orange/green/yellow chips) | 200 ✔ | **Search bar is the hero**, stat chips tumble with physics |

**Light or colour-led:** 8 of 9 Lane A references (Telescope, Razorpay, Micro, Adaline, Slush, Wembi, MAI, Cyera); only Elva is dark. The V2 rule "at least 3" is met with room to spare.

**Price peers ($0–30/mo):** Topmate (₹0 subscription, 10% per sale) and Flim (Free / €12.90–14.90 / €29.90–34.90 per month).

---

## Lane A: fresh award SaaS / app / AI landings

### A1. Telescope: "Real recommendations by real people"
- **URL:** https://telescope.fyi/ · country unverified · consumer platform in beta ("CURRENTLY IN BETA", seen), free sign-up
- **Award:** Awwwards **SOTD 15 Jul 2025**, 7.75/10. Louis Paquet, KOKI-KIKO, Adrien Vanderpotte, Kim Levan, Alaa Mendili. Tags: Mobile & Apps, Startups, App Style, Parallax, Storytelling, UI design.
- **Moves (seen):** (1) A loose **cloud of small real photos** around a two-line headline; scrolling pulls one face up until **one curator fills the screen** (name "Zarah Khan", topics "Food / Health / Music"). (2) **Word-by-word text fill**: the paragraph turns from grey to black as you scroll. (3) A **floating bottom pill** (logo · Login · lime "Sign up") on both sizes.
- **Phone:** works as a single column; the face-fill moment holds on 390 (seen).
- **Informs:** hero framing (a creator as the hero, not a phone), the "who it's for" chapter.
- **Source:** awwwards.com/sites/telescope · filmstrips `telescope_d/_m.jpg`.

### A2. Razorpay Sprint 26 🇮🇳 (Indian reference)
- **URL:** https://razorpay.com/sprint/26 · India · B2B payments SaaS, product-launch microsite
- **Award:** Awwwards **SOTD 26 May 2026**, 7.42. Razorpay Design (in-house). Jury text: "100+ product updates brought to life through 100+ scroll and click triggered interactions." Tags: Illustration, 3D, Interaction Design, Microinteractions, WebGL, Three.js, Webflow.
- **Moves (seen):** (1) **Numbered chapter rail** (01 Agentic Stack … 06 Business Banking) that doubles as navigation. (2) A **wireframe 3D shopper** walks through a blue city of billboards; each billboard is a product ("Magic Checkout", "Agentic Commerce", a chat card "Ask me anything", "Payment Completed" with ₹). (3) **One colour (electric blue) + white + black**, nothing else.
- **Phone:** the 3D chapter plays at 390, but one frame was **blank while the next scene loaded** (seen, `razorpay_m.jpg` frame 5). A warning for Indian 4G.
- **Informs:** chapter structure; a product shown as signs/objects in a world; one-colour discipline. Proof that an Indian SaaS brand can win SOTD.
- **Source:** awwwards.com/sites/razorpay-sprint-26 · `razorpay_d/_m.jpg`.

### A3. Micro: "An agent to do your work & an everything app to manage it"
- **URL:** https://www.micro.so/ · country unverified · productivity SaaS (pricing page exists, not fetched)
- **Award:** Awwwards **SOTD 1 Jun 2025**, 7.30. reformco, Robbie Wadley. Tags: Mobile & Apps, Startups, Parallax, Transitions, Interaction Design, Next.js.
- **Moves (seen):** (1) **Sans + serif mixed inside one headline** ("An agent *to do your work &*"). (2) A **mascot face** peeks out of the real app UI (inbox with "iMessage / WhatsApp / LinkedIn" channels). (3) Automation cards ("Morning Briefing", "Follow-up Finder", "Inbox Triage") and a chat panel answering a question. Note: the live page shows the line "**Placeholder copy** for skills, search, and direct commands" (seen), i.e. even award sites ship placeholders.
- **Phone:** stacks cleanly; UI shots shrink but stay legible.
- **Informs:** "inbox" as the stage for Pique's DM moment; automation recipes as named cards instead of a bento.
- **Source:** awwwards.com/sites/micro · `micro_d/_m.jpg`.

### A4. Adaline: "Never stop learning"
- **URL:** https://www.adaline.ai/ · country unverified · AI agent ops SaaS
- **Award:** Awwwards **SOTD 31 Jul 2025**, 7.35. Daybreak Studio. Tags: Startups, Scrolling, Gestures / Interaction, Interaction Design.
- **Moves (seen):** (1) An **ASCII / symbol-noise field** with a soft wave cutting through it, next to a calm headline. (2) Big **painted landscapes** as section backgrounds, with the product UI floating on top. (3) Tiny mono labels ("THE SELF-IMPROVING AGENT") and a dark-green pill CTA on cream.
- **Phone:** long page (13,364 px at 390); landscapes crop well.
- **Informs:** a "noise turns into signal" visual (comments as noise, one keyword lights up) without dark mode.
- **Source:** awwwards.com/sites/adaline · `adaline_d/_m.jpg`.

### A5. Slush: "Your money. Unstuck."
- **URL:** https://slush.app/ · country unverified · consumer wallet app (free)
- **Award:** Awwwards **SOTD 8 Jan 2026**, 7.34. HOLOGRAPHIK, Sui Foundation Design, Ilja van Eck. Tags: Mobile & Apps, Colorful, Illustration.
- **Moves (seen):** (1) **Huge condensed black type** ("EXPLORE DEFI OPPORTUNITIES") as poster screens. (2) **Sticker objects** (rocket, coin with a face, wallet) scattered around the wordmark. (3) A ticker strip ("SLUSH CARD WAITLIST IS LIVE") as the top bar.
- **Phone warning (seen):** at 390 the **six nav pills stay fixed** and cover a third of every screen (`slush_m.jpg`). Pique must not do this.
- **Informs:** a colour-led, playful, creator-friendly tone; poster-scale type per chapter; the waitlist ticker.
- **Source:** awwwards.com/sites/slush · `slush_d/_m.jpg`.

### A6. Wembi: "The Digital Twin of Everything"
- **URL:** https://www.wembi.ai/en · Italy (cookie notice in Italian, seen; company country unverified) · B2B AI
- **Award:** Awwwards **SOTD 1 Jul 2026**, 7.49. ET Studio. Tags: Startups, Clean, Colorful, Minimal, GSAP, Nuxt.
- **Moves (seen):** (1) **Outline wordmark** that reads as a circuit, in lime on pastel teal. (2) **N°001 / N.002 numbered chapters** ("WHAT", "HOW", "WHY"). (3) A **lime highlighter label** sliding across a soft 3D form ("Digital Twin / Functioning").
- **Phone:** works, but a large cookie panel sits over the lower third (seen).
- **Informs:** lime used on light, not on black; numbered chapters; label-pill highlight as the "keyword match" device.
- **Source:** awwwards.com/sites/wembi · `wembi_d/_m.jpg`.

### A7. Microsoft AI: "Humanist Superintelligence"
- **URL:** https://microsoft.ai/ · US · AI models (enterprise)
- **Award:** Awwwards **SOTD 30 Nov 2025**, 7.16. Microsoft AI (in-house). Tags: Clean, Colorful, Gestures / Interaction, WebGL.
- **Moves (seen):** (1) **Painterly moving gradient** hero instead of black + glow. (2) Model cards with **small illustrated icons** (flower, speech bubbles, waveform). (3) An **"Accessibility Mode" toggle** fixed bottom-left.
- **Informs:** warmth for an automation product; one-tap accessibility as a trust signal.
- **Source:** awwwards.com/sites/microsoft-ai · `microsoftai_d/_m.jpg`.

### A8. Cyera AI Guardian: "Secure the Unknown" (also Lane B)
- **URL:** https://secure-the-unknown.cyera.com/ · US (unverified) · B2B data security, campaign microsite
- **Award:** Awwwards **SOTD 11 Nov 2026** (today), 7.52. Active Theory. Jury text: "users pilot a vessel through three AI security planets, completing mini-games."
- **Moves (seen):** (1) **Flat illustrated space** in purple with lime crystals. (2) One button, **"Begin Your Mission"**, starts the experience. (3) Headline in three short beats ("Know Your Data. Control Your AI. Secure the Unknown.").
- **Interaction:** tapping "Begin Your Mission" started the sequence; the first payoff took **>10 s** in our run (`cyera-play_*.jpg`). Too slow for Pique's 5-second rule.
- **Informs:** the "mission / game" framing and 3-beat headline; not the duration.
- **Source:** awwwards.com/sites/cyera-ai-guardian · `cyera_d/_m.jpg`, `cyera-play_d/_m.jpg`.

### A9. Elva: "Meet Elva. A filmmaking crew in your phone." (also Lane B)
- **URL:** https://elvalabs.ai/ (awarded URL elva-labs.com now redirects) · country unverified · AI video editor app for creators
- **Award:** Awwwards **SOTD 15 Jun 2026**, 7.43. Lazarev. Jury text: "glass-blob persona with 30+ behavioral states, agentic UX."
- **Moves (seen):** (1) **Giant blurred headline** sits behind a sharp phone; the phone UI changes per chapter ("Scene Sense", "Choose And Share"). (2) A **percentage preloader**. (3) Persistent **"Try Yourself"** pill.
- **Interaction:** "Try Yourself" leaves the site for a **1-minute quiz** (`quiz.elvalabs.ai`, seen) → payoff ≈ 9.5 s to the quiz start; no product play on the page.
- **Why it's here despite being dark + phone mock:** it is a creator tool and shows what V1 did wrong at award level: the phone mock carries it on desktop, but on phone the blurred type and phone **overlap into a muddle** (`elva_m.jpg` frame 2).
- **Source:** awwwards.com/sites/elva · `elva_d/_m.jpg`, `elva-play_*.jpg`.

### Award-verified but not viewable on 2026-11-11
| Site | Award | What happened | Use |
|---|---|---|---|
| Jeton | SOTD 27 Jan 2025, 7.55, Bürocratik | 200, but a **"Local Regulatory Notice"** modal covers every frame; not accepted on Pique's behalf | Award text only: colourful 3D wallet |
| Cleo AI | SOTD 23 May 2026, 7.23, OddCommon | curl **403**; browser loads **"500. Something went wrong"** (web.meetcleo.com and meetcleo.com) | Award text only: "un-bank-y", data viz, storytelling |

---

## Lane B: interactive heroes the visitor operates

| # | Site | The interaction (operated) | Payoff (our run) | Phone 390 (seen) | Lesson for Pique |
|---|---|---|---|---|---|
| B1 | **Sonner** sonner.emilkowal.ski | Tap "Render a toast" → toast slides in bottom-right; 8 type chips (Success, Error, Promise…) each fire a different toast | **< 0.5 s**; full action + settle 3.0 s | ✅ toasts land at the bottom, thumb-reachable; stack and swipe | The **DM-sent toast** is the cheapest "it fired" proof. Tap to fire, stack them |
| B2 | **tldraw** tldraw.com | Landing is the canvas; draw with mouse or finger | **instant** (stroke appears as you drag) | ✅ toolbar docks bottom; touch-draw works | Hero = workspace, no explanation needed; but needs a prompt so visitors know what to do |
| B3 | **Linktree** linktr.ee | Type into `linktr.ee/____` → the field reads `linktr.ee/piquesample` | **instant** (each keystroke) | ✅ full-width field + big button; colour-led | **Type your own word** → it becomes yours. For Pique: type the keyword (e.g. SAMPLE "GUIDE") |
| B4 | **remove.bg** remove.bg | Tap a sample image → editor opens with the cut-out in progress | ~2.6 s to result screen | ✅ same flow | **Samples remove the blank-start problem.** Offer 3 SAMPLE posts to pick from. Note: site banner says it **moves to Canva on 1 Dec 2026** |
| B5 | **Lovable** lovable.dev | Prompt box is the hero; placeholder types itself; visitor types a prompt; sending goes to sign-up (not sent) | typing instant; real payoff gated behind sign-up | ⚠️ on 390 our typed text was lost when the cookie panel took focus (`lovable-play_m.jpg`) | Self-typing placeholder teaches the input. **Don't gate the payoff** |
| B6 | **Dub** dub.co | Tabs (Affiliate / Conversion Analytics / Short Links) over a live UI with a moving cursor; the UI auto-advances | auto (~3 s per state) | ✅ tabs wrap | **Autoplay with an override**: plays alone, the visitor can grab control |
| B7 | **Cal.com** cal.com | Small live widgets **inside the headline** change state ("Intro call 30m · Booked" → time chip) | auto; not operable | ✅ | A status chip inside the headline = the product's result, in a word |
| B8 | **Cyera** (A8) | "Begin Your Mission" → mini-game journey | **> 10 s** | ✅ loads; heavy | Game framing yes; length no |
| B9 | **Elva** (A9) | "Try Yourself" → off-site 1-minute quiz | ~9.5 s, leaves the page | ✅ | A "try it" that leaves the page loses the moment |
| — | Coolors generator | Spacebar → new palette | — | — | **403 bot wall** in curl and browser; not bypassed |

**Lane B rule distilled:** the best three (Sonner, Linktree, tldraw) pay off on the **first input, under 1 s, with no sign-up**, and the control is **one thumb-sized element** on a phone.

---

## Lane C: creator-native price peers

### C1. Topmate 🇮🇳: "Sell what your people ask for"
- **URL:** https://topmate.io/ · India (₹ prices and "₹100+ crore" seen; company HQ unverified, footer shows a San Francisco address) · **₹0 subscription, 10% per sale, 20% on marketplace sales** (`/pricing`, seen)
- **Moves (seen):** (1) A **DM → booking thread** in the hero: "Message: Hi, how do I book a call with you?" → `topmate.io/yourname` → "Resume review · 30 mins · ₹1,499" → "**Booking confirmed**". (2) **Poster-scale black condensed headline** on peach. (3) Product shown as **small real UI cards on real photos** (date picker, "Confirm and Pay", WhatsApp reminder).
- **Phone:** strong; but a **Google One Tap sign-in sheet** covers the bottom of every phone frame (seen). Pique must not do this.
- **Lesson:** the closest live cousin of Pique's comment → DM → result moment, done light and colour-led, in ₹. Their numbers are theirs, never Pique's.
- **Source:** `topmate_d/_m.jpg`.

### C2. Flim: "The Creative Sidekick"
- **URL:** https://flim.ai/ · France (unverified) · **Free / Basic €12.90–14.90 / Pro €29.90–34.90 per month** (`/pricing`, seen)
- **Award:** Awwwards **SOTD 11 Dec 2025**, 7.26. ToyFight. Tags: Colorful, Graphic design, GSAP, Lottie, Webflow.
- **Moves (seen):** (1) **Search bar as the hero** with a ⌘/ hint. (2) **Stat chips with physics** (1.5M stills, 15K ads) tumble in like stickers. (3) Inline icons in the sentence ("A new ● language… Built ▶▶ on…").
- **Source:** awwwards.com/sites/flim · `flim_d/_m.jpg`.

**Excluded from C:** Typefully (200, but a sign-up modal covered the page in both sizes and `/pricing` rendered no prices without JS: price unverified). Luma Dream Machine (SOTD 25 Jan 2025, but the awarded page now redirects to `/app`; plans start at $30/mo).

---

## Lane D: category UX benchmark (re-checked 2026-11-11, carried from V1)

They teach conversion, not the look. **None of their numbers or claims belong to Pique.** Phone filmstrips: `ux-<name>_d/_m.jpg`.

| Tool | Live 11 Nov | Changed since V1 (seen) | Conversion lesson kept |
|---|:-:|---|---|
| **ManyChat** | **403** (Cloudflare "Just a moment…", curl and browser) | Unverifiable | Phone comment→DM mock is the category's core proof. Pique shows it better, without borrowed claims |
| **Inrō** | 200 | Now leads with "AI-Powered Instagram DM automation", **AppSumo lifetime-deal countdown bar**, "Four things running in your DMs", "Try AI Agent →" | Ban-fear FAQ and a safety section; "first automation in minutes" style promise (Pique's version `[needs client input]`) |
| **CreatorFlow** | 200 | Headline now "More clicks, leads, and sales from Instagram"; free-course banner; cookie wall | Show the **conversation** in the first screen |
| **LinkDM** | 200 | Same: emoji trust bar, creator handle wall | Literal mechanism headline works; the emoji trust bar reads cheap |
| **Zorcha** | 200 | Now "Unlimited Free DM Automations"; "Meta Verified"; numbered "1 When someone comments… 2 Text them in DMs" | India's price anchor is **free and unlimited**; Pique's "India-friendly" must be shown with numbers once supplied |
| **SuperProfile** | 200 (→ /in) | New top bar: "schedule Instagram and Facebook posts with Auto-DM on every post" | ₹ pricing + Indian press = local trust |

Takeaway (unchanged): **no leader lets the visitor fire the comment→DM moment themselves.** That is still Pique's opening.

---

### Considered and excluded
| Site | Why excluded |
|---|---|
| Weavy (SOTD 28 Sep 2025) | weavy.ai now redirects to weave.figma.com; browser hit **ERR_TOO_MANY_REDIRECTS** (`weavy_*.jpg`). Awarded site gone |
| Luma Dream Machine (SOTD 25 Jan 2025) | Awarded page redirects to the app |
| Osmo (SOTD 16 Dec 2025) | Webflow resource library for developers; not a SaaS landing or creator peer |
| Easy Tomorrow, Sephora Pinball, Acura | Brand campaigns, not product pages |
| Grail, Linearity, Cerebrium, Moto, CRED, Why Zero, Vectr, Heron, Patch, Butter, Jitter, Edolus, Cash App | V1 references; excluded by the V2 brief |
| motionsites / recent.design catalogue entries (Mintlify, AuthKit, Aside…) | No verified award; kept as pattern library, not references |

---

## Synthesis: recurring patterns

| # | Pattern | Seen on | Pique fit on a phone |
|---|---|---|---|
| 1 | **First input pays off in < 1 s** (type, tap, draw) | Sonner, Linktree, tldraw | ✅ One thumb control; no sign-up; the whole V2 hero rule |
| 2 | **Type your own word → it becomes yours** | Linktree, Lovable, Flim | ✅ Visitor types the trigger keyword; it lights up in a SAMPLE comment |
| 3 | **Tap to fire a toast / notification** | Sonner, (Moto in V1) | ✅ "DM sent" toast stack at the bottom = thumb zone |
| 4 | **Pick a sample instead of a blank start** | remove.bg, Lovable placeholder | ✅ 3 SAMPLE posts/keywords as chips; zero thinking |
| 5 | **A conversation thread as the hero** | Topmate, CreatorFlow (D) | ✅ Native to Instagram users; already in their thumbs. Must be operable, not a video |
| 6 | **Autoplay that the visitor can take over** | Dub, Cal.com chips | ✅ Plays on load for the passive 70%; tap to grab control |
| 7 | **Live state chip inside the headline** | Cal.com, Flim, Micro | ✅ "DM sent ✓" chip in the headline line; costs nothing |
| 8 | **Numbered chapters / chaptered world** | Razorpay, Wembi, Telescope | ✅ Engage 01 → Capture 02 → Convert 03 (brand.json) as chapters; keep each light |
| 9 | **A real person as the hero, not a device** | Telescope, Topmate | ✅ A SAMPLE creator persona (illustrated or clearly labelled); no fake testimonial |
| 10 | **Poster-scale condensed type per screen** | Slush, Topmate, Razorpay | ✅ Big words read at 390; one line per screen |
| 11 | **Light or colour-led palette, one bold accent** | Telescope, Micro, Adaline, MAI, Slush, Wembi, Topmate, Linktree | ✅ The V1 escape route; owner left palette open |
| 12 | **Word-by-word text fill on scroll** | Telescope | ⚠️ Fine as a small moment; never a long pinned wait (V1 "do not") |
| 13 | **Sticker objects / physics chips** | Slush, Flim | ✅ Comment bubbles and DM chips as stickers that fall into a tray; cheap in CSS |
| 14 | **Noise → signal visual** | Adaline (ASCII field) | ⚠️ Good metaphor for "comments become leads"; must stay readable at 390 |
| 15 | **Full WebGL world / mini-game** | Razorpay, Cyera | ⚠️/❌ Award magnet but heavy (blank frame on Razorpay phone, >10 s Cyera payoff); use 2D/CSS for the same chaptered feel |
| 16 | **Phone mock beside headline** | Elva, ManyChat | ❌ Owner-rejected in V1; overlaps badly at 390 on Elva |
| 17 | **Fixed nav pills / sign-in sheets / cookie panels over content** | Slush, Topmate, Wembi, Lovable | ❌ Each one ate a third of the phone screen. Pique: one slim bar, no cookie banner pre-launch (audit H-6) |
| 18 | **"Try it" that leaves the page or needs sign-up** | Elva quiz, Lovable | ❌ Loses the moment. Pique's demo stays on the page; the waitlist comes after the payoff |

---

## Hero interaction shortlist: 5 playable ideas for Pique's comment → DM → lead moment

Ranked by **"wow in 5 s"** first, **phone fit** second. Every idea uses only `brand.json` facts (Engage / Capture / Convert, comment-to-DM, keyword triggers, lead capture, freebie/link delivery, campaign analytics). All demo text, names, handles and numbers are **SAMPLE** and labelled on screen.

| Rank | Idea | What the visitor does | Payoff (target) | Phone | Learned from |
|:-:|---|---|:-:|:-:|---|
| **1** | **"Type the word"** | Types a keyword (or taps a SAMPLE chip: GUIDE / LINK / FREE) into one field. A SAMPLE Reel's comments stream past; every comment containing the word **lights up**, and a DM bubble with the freebie link **fires** into a stack below, while a Campaign Snapshot counter ticks (labelled Sample) | **< 1 s** after first keystroke | ✅ one field, chips above the keyboard, DMs stack under it | Linktree, Sonner, remove.bg, Adaline |
| **2** | **"Reply to everyone"** | A SAMPLE post with a flood of comments ("link pls", "GUIDE", "how?"). One big button: **Reply to all**. Each comment flicks into a DM toast and the Engage → Capture → Convert chapter chips fill in turn | **< 1 s** per tap; whole flood in ~3 s | ✅ single thumb button; toasts in the thumb zone | Sonner, Topmate thread, Cal.com chips |
| **3** | **"Your inbox, before / after"** | A messy SAMPLE DM inbox (unread badges, missed "link?" requests, from `brand.json`.problem). Drag one slider or tap a switch: Pique on → every missed request gets the right DM and the inbox sorts into Leads | ~1 s | ✅ horizontal drag works with a thumb; tap fallback | Micro inbox UI, Dub autoplay + override |
| **4** | **"Drop a comment"** | Visitor writes their own comment under a SAMPLE creator post (any text). If it contains the SAMPLE keyword, they get the DM in a mini Instagram-style thread on the page, with the freebie link; if not, Pique shows "No trigger: try GUIDE" | ~1–2 s | ✅ native comment-box gesture; keyboard on phone | Lovable prompt box, Topmate thread, tldraw "hero is the workspace" |
| **5** | **"The comment that became a customer" (3 chapters)** | One tap per chapter: tap a SAMPLE comment (01 Engage) → it becomes a DM (02 Capture) → it lands as a lead row and a counter (03 Convert). Light, poster-type chapters | ~1 s per tap; story in ~4 taps | ✅ vertical, one tap each | Razorpay chapters, Telescope one-face focus, Wembi N° labels |

Recommended to build first: **#1** (fastest wow, teaches "keyword trigger" without words) with **#2's toast stack** as its output, and **#5** as the scroll-down chapter story. Autoplay fallback for all: if no input in 3 s, the demo types the SAMPLE keyword itself (Dub/Lovable pattern) and hands control back on touch.

---

## Verdict

- **Own the playable moment.** Pique's hero is a toy the visitor operates: type a word (or tap a SAMPLE chip) and watch comments light up and DMs fire in under 1 s, no sign-up, waitlist straight after the payoff. No leader in Lane D does this; Sonner, Linktree and tldraw prove it works on a phone.
- **Own a light or colour-led world, not dark + neon.** Eight of nine fresh award sites are light or colour-led. Pique should pick a bold, single-accent palette on light (Telescope/Micro calm, or Slush/Topmate/Linktree colour) for at least two of the three stage-5 concepts.
- **Own chaptered storytelling built from brand.json:** 01 Engage → 02 Capture → 03 Convert as numbered poster chapters with **kinetic, poster-scale type** (Razorpay, Wembi, Slush), each chapter with one tap-able beat, not a pinned scroll wait.
- **Own app-like feedback:** toasts, state chips inside the headline, counters that tick (all SAMPLE-labelled). These are the "futuristic" signals at near-zero weight, unlike WebGL worlds that blanked on a phone (Razorpay) or took >10 s (Cyera).
- **Own the creator, not the device:** a SAMPLE creator and their audience's comments are the story (Telescope, Topmate). Clarity comes from the demo, spectacle comes from the motion and colour; Pique needs both, and drops the phone mock, glass bento and anything that covers the phone screen.

**Blocked or gaps:** ManyChat (403 Cloudflare), Coolors (403), Cleo AI (403 / 500), Jeton (regulatory modal, not accepted), Weavy (redirect loop, site retired), Typefully (sign-up modal, prices unreadable). No FWA or CSSDA cross-check was run (Awwwards only). Country for most Lane A sites is unverified.
