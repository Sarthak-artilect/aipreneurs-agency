# Inrō (inro.social): reference audit for Pique V3

Study only. Inrō is a direct competitor. We take section **patterns** from it; its assets, code, copy, claims and numbers never go into Pique.
Captured 2026-11-15, read-only: no logins, no forms, no cart. All paths below are relative to `clients/pique/research/v3/inro/`.

| Evidence | Path |
|---|---|
| Full-page shots, home + /pricing (1440, 390, 390 with reduced motion) | `shots/home-desktop.png`, `shots/home-mobile.png`, `shots/home-mobile-reduced.png`, `shots/pricing-desktop.png`, `shots/pricing-mobile.png`, `shots/pricing-mobile-reduced.png` |
| Wheel-scroll filmstrips (43 frames at 1440, 67 at 390) + contact sheets | `capture/frames-desktop/sNNN.jpg`, `capture/frames-phone/`, `capture/sheet-desktop.jpg`, `capture/sheet-phone.jpg` |
| Stack, fonts, colours, sticky elements, weight, page text | `capture/report.json`, `capture/text-visible.txt` |
| Lighthouse 12.8.2, mobile, home | `lighthouse/home-mobile.json` |
| Phone tiles for review (cropped from the full-page shots) | `views/home-390-0..2.jpg`, `views/pricing-390-0.jpg`, `views/pricing-1440.jpg` |
| Phone measurements (390 × 844, read-only Playwright probe, 8 s idle) | numbers quoted inline as "probe" |

Note: in the 390 full-page shot some images show as blank boxes (testimonial photo, integrations orbit, how-it-works art, final-CTA photo). That comes from lazy-loading during the capture. The filmstrip shows they load during a real scroll (`capture/sheet-phone.jpg`), so it is not counted as a defect.

---

## 1. At a glance

| Measure | Score | Bar | Verdict |
|---|---|---|---|
| **CRO checklist** (20 points, adapted to a SaaS landing page) | **14.5 / 20** | ≥ 17 and every ★ at 1 | Not ship-ready by our standard. ★ items 2, 5 and 11 are at 0.5 |
| **Design rubric** (Pique RUBRIC.md, 8 × 5) | **27 / 40** | ≥ 32, nothing below 3 | Below the bar. Futuristic feel scores 2 |
| Lighthouse mobile: Performance | **58** | ≥ 85 | Fails |
| Lighthouse mobile: Accessibility / Best practices / SEO | **100 / 79 / 100** | | Strong. BP loses points on third-party cookies (Clarity, YouTube) |
| LCP / FCP / TBT / CLS | **6.0 s / 4.0 s / 170 ms / 0.068** | LCP ≤ 2.5 s | LCP is 2.4× the target. The LCP element is a hero chat-avatar image |
| Speed index / time to interactive | **13.1 s / 20.9 s** | | Very slow on a throttled phone |
| Page weight (Lighthouse mobile) | **2,823 KiB** | | YouTube embed 1,114 KB, Webflow CDN 889 KB, Facebook pixel 263 KB |
| Page length | **12,268 px desktop (13.6 screens) · 16,532 px phone (19.6 screens of 844)** | | Long. Safety proof sits at screen ~10 on the phone |

### Three numbers a founder would feel (390 × 844 probe)
1. **98 of 114 tap targets on the home page are under 44 px.** Every button is 40 px tall, and the AppSumo "Get the deal" button is 24 px.
2. **The LCP is 6.0 s on a mobile connection**, and the page is not interactive until 20.9 s (Lighthouse `largest-contentful-paint`, `interactive`).
3. **There are three solid buttons in the first phone screen**: "Get the deal" (y 40), "Create account" (y 76) and "Get started for free" (y 346). Two of them go to the same signup under different words.

### Stack fingerprint (from `capture/report.json`)
- Webflow (IX2) + jQuery 3.5.1; GSAP 3.32 bundled by Webflow; Lottie and Splide/Swiper sliders. The next/nuxt/svelte signatures are false positives from bundled strings.
- Type: **system-ui only** (400 / 500 / 900). Hero H1 is 31.2 px on the phone; the smallest text is 12 px.
- Colour: ink `#060404` and white, surface `#F5F5F4`, interactive blue `#006EEE`. The block colours yellow `#FAC739`, green `#008560` and purple `#553696` are used only for the use-case cards.
- Motion: no ScrollTrigger pins and no canvas or WebGL. The one sticky element is the navbar (72 px), and there is one CSS marquee (logos, 50 s linear). Everything else is Webflow interactions and autoplay sliders.
- Tracking: Facebook pixel and Microsoft Clarity (Lighthouse `third-party-summary`).

---

## 2. Section inventory (home, in order)

| # | Section (headline pattern) | Job | Layout at 1440 | Copy pattern | Motion / interaction | At 390 | Frame |
|---|---|---|---|---|---|---|---|
| 0 | AppSumo bar | Urgency / deal | Full-width yellow strip with a live countdown | Partner + "lifetime deal" + countdown | Countdown ticks | 60 px tall and wraps to 2 lines. Pushes the hero down | `s000` |
| 1 | Nav | Wayfinding | Logo, 4 dropdowns + Pricing, Log in, solid "Create account", outline "Get a demo" | | Sticky 72 px | Logo + "Create account" + burger. **Sticky CTA stays visible** (probe at y 3000) | `s000` |
| 2 | Hero | 5-second test + first ask | Left: trust line (avatars + "10,000+" + 2 brand names), 2-line slogan H1, category subhead, solid + outline CTA, Meta badge. Right: chat thread. Below: logo marquee + Product Hunt rating card | **"[Platform] means business"**: a slogan-pun H1, so the category sits only in the subhead | Chat thread auto-plays messages with "Added to folder" and "automation triggered" system chips. Marquee | Stacks. H1 top 200 / bottom 258, CTA at 346, chat thread starts at ~450 and is **partly visible in the first screen** | `s000`, `views/home-390-0.jpg` |
| 3 | "Four things running in your DMs" | Product map | 4 equal cards, each an Instagram-native UI mock (AI chat, campaign with voice note, comment sheet, story) + "See a full product tour" | **"[Number] things running in your [place]"** | Card text + link are not visible at rest in the 1440 frame (they appear on reveal or hover) | 4 cards stack to ~2,700 px. Each card gets extra overlay mocks (personality analysis, conversion funnel) | `s003` |
| 4 | "The inbox people still open" | Why this channel | Centred H2 + subline + CTA pair + 3 big stat cards (90% / 60% / 28%) | **Contrarian channel claim**: "The [channel] people still open" | Static | 3 tall stat cards, ~600 px | `s006` |
| 5 | "Reply to every DM, in your voice" | Flagship feature (AI agent) | Left: 4-item vertical accordion with a progress rail. Right: one mock that changes with the active item | **"[Verb] every [unit], in your voice"** + benefit-first sub-items ("The same nine questions, answered forever") | **Auto-advancing tabs with a progress line and a pause button.** The mock swaps per tab | The accordion stacks above the mock. Rail kept | `s009` |
| 6 | "What it looks like when it's running" | Use cases / outcomes | Horizontal rail of full-bleed colour cards (blue, yellow, green, purple). Each has an eyebrow tag, outcome H3, sub, CTA and UI mock. Arrows + progress dashes | **Scenario headlines with a time or number anchor**: "Your reel from March is still selling", "The DM that closes while you're closed" | Autoplay carousel + arrows | One card per view, swipe + arrows (arrows 40 px) | `s012` |
| 7 | "See Inrō in action in 2 minutes" | Demo video | Dark band, H2 + 2 link buttons, YouTube embed (via Embedly) | **"See [brand] in action in [time]"** | Click-to-play video | Embed fits the width | `s015` |
| 8 | "Instagram automation live in 5 minutes" | Time to value (templates) | 12 template cards in a rail: flow thumbnail, type tag, outcome title, author | **"[Outcome] live in [time]"** + "copy, change the keyword, go live" | Slider | One card per view | `s018` |
| 9 | "What people say once it's running" | Social proof | Rail of large cards: half photo, half quote, name + title. 8 quotes | **"What people say once it's running"** | Slider with dashes | Photo above the quote. Card ~700 px tall | `s021` |
| 10 | "Connect Instagram to the rest of your stack" | Integrations | Left copy + CTA, right a ring/orbit of tool logos | **"Connect [platform] to the rest of your [stack]"** | Logos float on the orbit | Orbit below the copy | `s024` |
| 11 | "Is Inrō a safe automation tool?" | Objection: bans and data | Dark band, shield icon, 2 × 2 trust cards (Meta Tech Provider, data, GDPR, EU AI Act) | **Objection stated as the headline question** | Static | 4 stacked cards, ~950 px. Arrives at screen ~10 | `s026` |
| 12 | "Here's how it works" | 3 steps | 3 cards: mini illustration (trigger chips, voice note, notification), number, verb title, sub + CTA | **"Pick / Write / Let it run"**: imperative verbs | Small chip illustrations | 3 stacked cards | `s030` |
| 13 | FAQ | Objections + SEO | Dark, mascot, 11 accordions (incl. "Is Inrō better than ManyChat?", "…without getting banned?") | Real search-query questions | Accordion | Full width, rows ≥ 56 px | `s031`+ |
| 14 | Final CTA | Last ask + risk reversal | Dark card: H2, "Free plan, no card…", CTA pair, check row (Free plan · Meta Tech Provider · Setup in 5 minutes), photo | **"Set your [X] live today!"** + 3-check row | Static | Stacks, photo below | `s038` |
| 15 | Footer | SEO hub | Mega footer: Product, Compare (vs ManyChat, LinkDM, CreatorFlow, InstantDM, ReplyRush), Business types, Use cases, Resources, Free IG tools | | | ~2,000 px single-column link list | `views/home-390-2.jpg` |

**/pricing** (`shots/pricing-desktop.png`, `views/pricing-1440.jpg`): 3 colour plan cards (Free €0 / Pro €12.99 with a 14-day trial / Annual €1,249 struck through from €1,800) + a Managed band. Then a "Calculate the cost of your Pro plan" contact-count calculator with "Only pay for what you use", a full comparison table, an AI upsell band, the Managed plan, 21 FAQs and a final CTA. At 390: Pro's button sits at y 912, below the first screen, and the comparison table becomes a ~5,000 px list of Free / Pro / Managed rows. A decorative blue starburst widens the document to **1,198 px** (`scrollWidth` 1198). `body { overflow-x: hidden }` clips it, so a swipe does not scroll sideways in Chrome, but it is an iOS-Safari risk. The same starburst is why `pricing-mobile.png` came out 1,198 px wide.

---

## 3. CRO checklist (live, adapted for a SaaS landing page)

| # | ★ | Item | Score | Evidence |
|---|---|---|---|---|
| 1 | ★ | 5-second test at 390 | 1 | Category ("AI-Powered Instagram DM automation tool…"), audience ("creators and brands") and CTA (y 346) all sit above 844. The H1 itself is a slogan |
| 2 | ★ | One primary action per screen | **0.5** | First phone screen: 3 solid buttons (AppSumo deal, Create account, Get started for free). `views/home-390-0.jpg` |
| 3 | | CTA in first screen, then sticky | 1 | CTA at 346. Sticky "Create account" in the nav (probe, y 3000) |
| 4 | | CTA wording states the outcome | 0.5 | Signup has 4 wordings: "Create account", "Get started for free", "Start free", "Start for free". The section CTAs are good ("Capture every lead", "Automate your comments →") |
| 5 | ★ | Proof within one scroll of every ask | **0.5** | Hero: logos + PH 4.9 (16 reviews) right below. But testimonials sit at 6,272 px, and the AI agent ask ("Try AI Agent now", 2,475 px) has no proof beside it |
| 6 | | Objections answered where they arise | 1 | Ban fear, data, "sound like a bot", "do I need to code" all answered: safety section + FAQ (`s026`, FAQ in `text-visible.txt`) |
| 7 | | Price before the ask | 0.5 | Home shows no price; "Free plan, no card" appears only in the final CTA. The paid price lives on /pricing only |
| 8 | | Risk reversal near the action | 0.5 | "Free plan, no card" + check row only at the final CTA. The hero shows only the Meta badge |
| 9 | ★ | Forms minimal and honest | 1 (n/a) | No form on the page. Signup happens off-site and was not tested |
| 10 | | Contact paths real | 1 | "Get a demo" everywhere, "Contact us" in the footer |
| 11 | ★ | Nothing invented | **0.5** | Unverifiable from outside, but 90% / 60% / 28% are shown with no source or footnote (`s006`). A countdown banner. "10,000+" is unsourced. **For Pique this would be a 0** (brand.json rule: sample numbers only inside labelled mocks) |
| 12 | | Navigation short | 1 | 5 top items + Log in / Create account / Demo |
| 13 | | Cards sell (feature + template cards) | 0.5 | Feature cards are strong. Template thumbnails are illegible at card size, and all 12 show the same author (`s018`) |
| 14 | | Product in first phone screen (adapted) | 1 | Hero chat demo starts at ~450 px on the phone |
| 15 | | Speed | **0** | Perf 58, LCP 6.0 s, SI 13.1 s |
| 16 | | Thumb zone | **0** | 98 / 114 targets under 44 px. The sticky CTA is at the top, not in the thumb zone |
| 17 | | Findability | 1 | Solutions by business type, template library, use-case and "vs" pages |
| 18 | | No dead ends | 1 | Every section has a CTA. Ends on a CTA + mega footer |
| 19 | ★ | Signup path works and is measured (adapted) | 1 | All primary CTAs go to signup or demo. Facebook pixel + Clarity present. The flow itself was not exercised |
| 20 | | Funnel accessibility | 1 | Lighthouse a11y 100, contrast passes, pause button on the auto-tabs. Keyboard order not hand-tested |
| | | **Total** | **14.5 / 20** | ★ below 1: **#2, #5, #11** |

## 4. Design rubric (Pique RUBRIC.md dimensions, 0–5)

| # | Dimension | Score | Why |
|---|---|---|---|
| 1 | Brand fidelity (to its own brand) | 3 | Pixel-block logo and flame mascot are distinctive, and the 4 block colours are used well on the use-case cards. Everything else is a generic system-ui, black/white Webflow SaaS page |
| 2 | Futuristic feel | **2** | The hero is something to **watch** (an auto-playing chat), not something to do. No moment where the visitor triggers the product. The auto-tab accordion is the most alive part |
| 3 | Hierarchy and type | 4 | One focal point per viewport, consistent 900-weight heads, generous whitespace (`s006`, `s026`). The only flaw is a slogan H1 |
| 4 | Product presentation | 4 | Real-looking Instagram-native UI (comment sheet, story, DM with voice note, campaign picker) carries every feature (`s003`, `s012`). Template thumbnails are the weak spot |
| 5 | Mobile experience | 3 | Designed stacks and a sticky CTA, no sideways scroll on home. But 40 px buttons, 19.6 screens of length, ~2,700 px of stacked feature mocks, a ~2,000 px footer, and the pricing table blows out to ~5,000 px |
| 6 | Motion restraint | 4 | Calm. Autoplay is limited to the hero thread, accordion and sliders, with a pause control. No scroll-jacking |
| 7 | Facts and claims | 3 | Named testimonials with titles and photos (good). The stats are unsourced, and PH "4.9" rests on 16 reviews. The countdown adds pressure |
| 8 | Conversion clarity | 4 | Free path is obvious everywhere. /pricing is transparent, with a calculator and "pay only for activated contacts". Home never states a price |
| | **Total** | **27 / 40** | |

---

## 5. What works (ranked)

| # | What | Why it works | Where |
|---|---|---|---|
| 1 | **Instagram-native UI as the proof** | Every feature is shown inside the surfaces the buyer already knows (comment sheet, story, DM thread), so the visitor sees the outcome rather than reading about it | `capture/frames-desktop/s003.jpg`, `views/home-390-0.jpg` |
| 2 | **Scenario headlines with a time or number anchor** | "Your reel from March is still selling" and "The 4,000 people who commented last week" sell a specific moment, not a feature | `capture/frames-desktop/s012.jpg` |
| 3 | **Auto-advancing accordion + progress rail + pause** | 4 benefits shown one at a time with the matching mock. The visitor can read, jump or pause; it is calm, accessible and phone-friendly | `capture/frames-desktop/s009.jpg` |
| 4 | **Ban fear handled as a headline question** | "Is Inrō a safe automation tool?" names the #1 objection outright, then answers it with Meta / GDPR / EU AI Act cards, and the FAQ repeats it | `capture/frames-desktop/s026.jpg` |
| 5 | **Time-to-value framing** | "Live in 5 minutes", "copy a template, change the keyword, go live" and the 3 imperative steps make setup feel trivial | `capture/frames-desktop/s018.jpg`, `s030.jpg` |
| 6 | **Hero trust stack** | Avatar row + count + 2 brand names above the H1, the Meta badge under the CTAs, then a logo marquee + rating card: proof before the first scroll | `capture/frames-desktop/s000.jpg` |
| 7 | **Pricing calculator + "only pay for what you use"** | Answers "what will this cost me?" interactively before signup | `shots/pricing-desktop.png` |
| 8 | **SEO footer hub** | "vs" pages for 5 rivals, use cases, free IG tools: a long-tail capture machine | `views/home-390-2.jpg` |

## 6. What breaks (ranked; 📱 = phone-specific)

| # | Severity | Problem | Evidence | Fix (what Pique does instead) |
|---|---|---|---|---|
| 1 | High | **Slow**: LCP 6.0 s, SI 13.1 s, TTI 20.9 s, 2.8 MB. The YouTube embed pulls 1.1 MB even though it is mid-page | `lighthouse/home-mobile.json` (`largest-contentful-paint`, `third-party-summary`) | Static first frame for the hero, a click-to-load video facade, no heavy CMS runtime |
| 2 | High 📱 | **Tap targets**: 98 / 114 under 44 px. Buttons are 40 px, "Get the deal" is 24 px, slider arrows are 40 px | probe | 48 px buttons and a bottom-docked sticky CTA on the phone |
| 3 | High 📱 | **Three solid CTAs in the first phone screen** + 4 wordings for one signup | `views/home-390-0.jpg`, probe | One solid CTA, one wording, used everywhere |
| 4 | High | **Unsourced stats** (90% / 60% / 28%), a "10,000+" count, and a countdown banner | `capture/frames-desktop/s006.jpg`, `s000.jpg` | Pique shows numbers only inside UI mocks labelled SAMPLE (brand.json rule). No countdowns |
| 5 | Medium | **Slogan H1** ("Instagram means business"): the category sits only in the subhead | `s000` | The H1 states the outcome. Pique's brief line "Turn audience interest into growth." + the comment-to-DM mechanic visible in the hero |
| 6 | Medium 📱 | **19.6 phone screens**. The feature cards stack to ~2,700 px, safety proof arrives at screen ~10, and testimonials sit at 6,272 px (desktop) | `capture/report.json` phone `scrollH` 16,532 | Swipe rails for the card groups, trust moved next to the first ask, a shorter page |
| 7 | Medium | **Watch-only hero**: the chat plays by itself and the visitor cannot trigger anything | `s000`, filmstrip | Pique's rubric: the hero is a toy (type a keyword, see it matched and DM'd in under 1 s) |
| 8 | Medium 📱 | **Pricing on the phone**: Pro's button sits below the first screen (y 912), the comparison table becomes a ~5,000 px list, and the decorative starburst widens the document to 1,198 px | probe, `views/pricing-390-0.jpg` | Plan switcher tabs on the phone, a collapsed compare table, no off-canvas decoration |
| 9 | Low | **Template cards**: illegible flow thumbnails, same author on all 12 | `s018` | Fewer recipes, each with a readable 3-step preview |
| 10 | Low | **No price on home**; risk reversal only at the bottom | `text-visible.txt` | A "Free to start" line under the hero CTA (Pique is pre-launch: a waitlist line instead) |

---

## 7. Harvest candidates for Pique

| # | Pattern | Why take it | What Pique does better |
|---|---|---|---|
| 1 | **Instagram-native product mocks** (comment sheet → DM thread → link card) | The strongest thing on the page: proof by showing | Build it in HTML (no screenshots), tag every counter SAMPLE, and make it **operable**: the visitor types the keyword and sees the matching comments replied to and DM toasts stacking in under 1 s (RUBRIC #2). Inrō's version is watch-only |
| 2 | **Auto-advancing tab rail with progress + pause** | Calm, accessible way to show several benefits with one mock | Make it the **01 Engage / 02 Capture / 03 Convert** chapters (brand.json `how_it_works`). Each tab pays off on one tap, hands control back on touch, and has the same rail on the phone |
| 3 | **Scenario-headline use-case rail** | Selling moments ("your reel from March is still selling") beats selling features | Creator scenarios drawn only from the brief's problems (freebies lost in DMs, slow manual replies, no visibility into what converts). A swipe rail on the phone, 3–4 cards, Pique's palette, no Inrō phrasing |
| 4 | **Objection as the headline question** ("Is it safe?") | Ban fear is the category's #1 doubt, and naming it builds trust | Place it **next to the first ask**, not at screen 10. Use only facts Pique can verify. No Meta or compliance badge until confirmed: show a visible placeholder + client question instead |
| 5 | **Three imperative steps + "live in minutes" templates** | Makes setup feel trivial | Merge both into one section: 3 starter recipes (freebie, lead capture, link drop) with readable previews. No "5 minutes" claim unless Pique supplies it |
| 6 | **Final CTA with a check row of risk reversals** | A clean last ask that lists the safety nets | Pre-launch version: waitlist CTA + only true checks (for example "Freemium entry" from brand.json `business_model`). One wording, 48 px, the same CTA as the hero |

Not to harvest: the countdown or deal bar, unsourced stat cards, the logo marquee (Pique has no customers yet), the mega footer (pre-launch), and system-ui as the only typeface.
