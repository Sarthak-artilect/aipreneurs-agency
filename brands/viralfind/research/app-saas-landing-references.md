# App and SaaS landing references: Viralfind home, version 2 (futuristic pass)

Researched 2026-12-01 by revamp-researcher. 11 futuristic references (5 from the motionsites catalog, 2 live v0 templates, 4 from the recent.design catalog) and 5 measured stores. One page (home), phone first.

**How each claim was checked**
- **Measured** = `node engine/tools/sell-probe.js --url ... --type landing --category app-saas-landing --out clients/viralfind/research/sell-benchmarks` at 390 x 844, read-only, run 2026-12-01 (JSON and filmstrips in `research/sell-benchmarks/`).
- **Live check** = HTTP status from curl on 2026-12-01. All 200. No login, no gated asset, no form submitted.
- **Award claims: none made.** No Awwwards, FWA or CSSDA page was opened for these sites, so no award is claimed (unverified). "Source" below is the catalogue that lists the site.
- **Probe limit (read this before the numbers):** the probe finds an action by its button label. It misses a hero button that sits in a paste box ("Get free clips", "Make clips") and does not count a solid header pill or a sticky bar as a sticky action. Where that changes a number, the row says so and gives an estimate from the filmstrip, marked est.
- **Motionsites rows:** a motionsites URL is a gallery modal over a poster, not a page. The prompt is paid, so nothing was bought. The action's position and pinned screens at 390 cannot be measured there and are marked n/a. The move is read from the poster, which is public (HTTP 200).
- Facts about Viralfind come only from `source/facts/*.json` and `design/SELL-PLAN.json`. Nothing here is a Viralfind claim.

---

## How the category sells (measured)

Phone 390 x 844, one screen = 844 px. "Action" = the sign-up or try button. Header action means a solid pill in the header on every screen.

| Store | Country | Page | Action's top at 390 (px) | Page length (screens) | Longest stretch without the action (screens, probe) | Pinned screens | Persistent action the probe does not count |
|---|---|---|---:|---:|---:|---:|---|
| Zerodha | IN (verified, playbook §10) | home, "Sign up for free" | 529 | 8.1 | 2.5 (screens 1 to 3.5) | 0 | none |
| Opus Clip | n/v | home, "Get free clips" in the link box | est. 430 (probe saw "Contact Us" at 6.5 screens, a miss) | 7.9 | probe 6; in fact 0 | 0 | sticky bottom bar "Get 90 Credits for Free, no credit card required" on every screen; header pill "Sign up, it's free" |
| Quso.ai (vidyo.ai redirects here) | n/v | home, "Make clips" in the link box | est. 360 (probe saw "Add to Claude" at 4.8 screens, a miss) | 13.9 | probe 4; in fact 0 | 0 | sticky bottom bar "Make your first clips, creating an account is free"; header "Get started" |
| Submagic | n/v | home, "Create your short, try for free" | 165 | 15 | probe 12; in fact 0 | 0 | solid orange header pill "Try For Free" on every screen |
| Aside (AI browser, YC-backed per its page) | n/v | home, "Send download link" | 322 | 8.7 | 6.5 (screens 0.5 to 7) | 0 | none |
| **Viralfind, live v5 (home-live.json, 2026-12-01 06:24)** | IN | home, "Get early access" | **324** | **14.3** | **2.5** (screens 1 to 3.5) | **0** | floating header "Get early access" turns solid once the hero button leaves (judged from the filmstrip; the probe does not count it) |

Headline and button readable: Zerodha 0.2 s, Submagic 0.9 s, Opus 1.1 s, Quso 0.4 s, Aside 0.6 s, Viralfind 0.8 s (limit 1.5 s).

- **Every winner does:** puts the action inside screen 1 (165 to 529 px, median about 360), uses a page of 8 to 15 screens, pins nothing, and keeps a solid action reachable on every screen without a second competing button (a header pill or a sticky bar on the three creator tools).
- **None of them does:** hold the scroll before the action, hide the headline behind an intro, or cover the button with a hero visual. The two creator tools with a link box make the first action the product's own job, not a sign-up.
- **The number Viralfind should beat:** action top 324 px, 0 pinned (already ahead of 4 of 5), and then page length 14.3 to 11 screens or fewer (PM plan D3) and the longest stretch without a solid action from 2.5 screens to 0, using the header button the way Submagic does. Every signature move below must leave 324 px and 0 pinned untouched.

---

## The floor (Rohit's six axes) and what a reference must clear

From `source/intake/OWNER-REVIEW-2026-12-01.md`, V13.5.1 measured: glow and arcs behind the hero, navy gradient frame with 1 px border and 65 px shadow, alternating white, pale and navy bands; floating pill header with 5 links and a solid CTA; one vertical flow with nothing scrolling inside anything and no swipe rails; outcome headlines of 5 words or fewer; panel, card and chip layers with 14 px radius; H1 clamp(52px, 7.5vw, 108px), weight 730, tracking -0.055em. A reference falls below the floor when it is flat, edge-to-edge nav, rail-driven, prose-led or loose in type. All 11 below were read against these six axes; the "Floor" column says which axes they teach, none is below it. Excluded for falling below the floor: see "Considered and excluded".

---

## At a glance (the look)

| # | Reference | Source | Country | Signature move | HTTP, 2026-12-01 | Action top at 390 (px) | Pinned screens at 390 | Floor |
|---|---|---|---|---|---|---|---|---|
| 1 | Neuralyn (motionsites `neuralyn-hero`) | motionsites | n/v | Dashboard window rising from the bottom edge under the CTA, italic serif accent word in the H1 | 200 (page and poster) | n/a (poster) | n/a | aesthetics, components |
| 2 | Digitwist (motionsites `digitwist-hero`) | motionsites | n/v | Cobalt light curtains on black, big two-weight H1, white pill with an arrow chip | 200 | n/a | n/a | aesthetics, typography |
| 3 | Vitara (motionsites `vitara-hero`, paid prompt, poster only) | motionsites | n/v | Light page, dark prompt card with chips, grain band dissolving into a dark section | 200 | n/a | n/a | aesthetics, components |
| 4 | Bloom AI (motionsites `bloom-ai-hero`) | motionsites | n/v | Glass panel and glass cards over a dark scene, italic accent word | 200 | n/a | n/a | components, aesthetics |
| 5 | Mindloop landing (motionsites `mindloop-landing`) | motionsites | n/v | Chaptered page inside a phone-like frame: each chapter a new scene | 200 | n/a | n/a | aesthetics, messaging |
| 6 | Optimus (v0 template LHv4frpA7Us, live demo) | v0 | n/v | Dither-dot field behind the H1, headline word morph, mono labels | 200 (template page and demo) | 544 | 0 | typography, aesthetics |
| 7 | Agentic (v0 template ugbOGUSE9MB, live demo) | v0 | n/v | Numbered chapters, terminal-style panels | 200 (template page and demo) | 11.7 screens down (no hero action) | 0 | components |
| 8 | Aside | recent.design (AI) | n/v | Sky-gradient hero with the app window rising from the bottom edge under the button | 200 | 322 | 0 | aesthetics, components |
| 9 | Mintlify | recent.design (AI) | n/v | Light, green line-art waves, product window peeking under two buttons, logo wall right after | 200 | 366 | 0 | aesthetics, navigation |
| 10 | Superpower | recent.design (Health) | n/v | Dark-to-light hero with the phone product rising, stats, member photos | 200 | 378 | **2** | aesthetics (the pinned part is the lesson) |
| 11 | Amie | recent.design (Product) | n/v | Soft illustrated product surfaces, large calm type | 200 | 398 | 0 | typography, components |

Price peers (a creator tool at a creator price): Opus Clip, Quso.ai and Submagic in the benchmark above. Their prices were not read (no `/products.json` on a SaaS site), so price peerage is unverified. Indian site: Zerodha (benchmark). No Indian futuristic reference was found in the catalogues, so none is claimed.

---

## Reference cards

### 1. Neuralyn: motionsites `neuralyn-hero`
- **URL:** https://motionsites.ai/?prompt=neuralyn-hero (poster https://motionsites.ai/assets/hero-neuralyn-poster-BrDgI9_4.png) · country n/v · tier: tech template, no price.
- **Source:** motionsites catalog (`library/references/motionsites/catalog.json`), free tier, prompt not captured. Award: none claimed.
- **Moves worth learning:** (1) the product window rises from the bottom edge under the button, so the button and H1 are clear and the product starts in screen 1 (read from the poster, verified); (2) one italic serif accent word inside a sans H1 (poster shows "Overview"); (3) a pill announcement chip above the H1 (poster).
- **Informs:** home hero. **Live check:** HTTP 200, 2026-12-01. Action at 390: n/a. Pinned: n/a.

### 2. Digitwist: motionsites `digitwist-hero`
- **URL:** https://motionsites.ai/?prompt=digitwist-hero · n/v.
- **Source:** motionsites catalog. Award: none claimed.
- **Moves worth learning:** (1) blue light curtains as the only decoration: a stark black and cobalt palette with no photo (poster); (2) a very large H1 in a heavy and a light weight with one tight line above it (poster); (3) a white pill button with a coloured arrow chip. Viralfind's cobalt and navy already match the palette.
- **Informs:** the navy bands and the closing band. **Live check:** HTTP 200. Action at 390: n/a. Pinned: n/a.

### 3. Vitara: motionsites `vitara-hero`
- **URL:** https://motionsites.ai/?prompt=vitara-hero · n/v. Prompt is paid, not bought. Poster read.
- **Source:** motionsites catalog (poster reviewed 2026-10-26, re-read 2026-12-01). Award: none claimed.
- **Moves worth learning:** (1) a light hero that steps into a dark section through a grain band (the one move that makes a white-to-navy change feel designed); (2) a dark card holding the product's own input with chips; (3) a two-line large H1 with one supporting line.
- **Informs:** the step from the hero into the first navy band. **Live check:** HTTP 200. Action at 390: n/a. Pinned: n/a.

### 4. Bloom AI: motionsites `bloom-ai-hero`
- **URL:** https://motionsites.ai/?prompt=bloom-ai-hero · n/v.
- **Source:** motionsites catalog (poster). Award: none claimed.
- **Moves worth learning:** (1) layered glass: a tall panel and small cards over a deep scene gives depth with no extra images; (2) an italic accent word in the H1; (3) soft pills as secondary links. Backdrop blur is the cost on a low-end Android.
- **Informs:** the demo window frame, feature cards on navy. **Live check:** HTTP 200. Action at 390: n/a. Pinned: n/a.

### 5. Mindloop landing: motionsites `mindloop-landing`
- **URL:** https://motionsites.ai/?prompt=mindloop-landing · n/v.
- **Source:** motionsites catalog (poster). Award: none claimed.
- **Moves worth learning:** (1) the whole page is chaptered: each scroll chapter a new scene with its own big line (poster); (2) a single email field and button right under the H1 (poster); (3) one glowing mark as the page's anchor image.
- **Informs:** how the bands of Viralfind read as chapters. **Live check:** HTTP 200. Action at 390: n/a. Pinned: n/a.

### 6. Optimus: v0 template "Optimus, the AI platform to build and ship"
- **URL:** https://v0.app/templates/LHv4frpA7Us (template) · live demo https://v0-optimus-delta.vercel.app (HTTP 200 both, 2026-12-01).
- **Source:** v0.app/templates, found 2026-12-01. Award: none claimed.
- **Measured at 390:** action "Start free trial" top 544 px; headline readable at 1.5 s (limit 1.5, borderline because the H1 word morphs "create" to "scale"); 18.3 screens; longest stretch without the action 12.5 screens; pinned 0; React error #418 on load (hydration).
- **Moves worth learning:** (1) the dither-dot field behind the H1 gives light and depth in monochrome; (2) mono small-caps labels above sections; (3) live counters as a stats band. The H1 morph delays a stable headline, so do not copy it.
- **Informs:** the glow and arcs behind the hero, the stats strip. **Live check:** 200.

### 7. Agentic: v0 template "AGENTIC, build and orchestrate AI agents"
- **URL:** https://v0.app/templates/ugbOGUSE9MB · live demo https://v0-modern-agentic.vercel.app (HTTP 200 both).
- **Measured at 390:** H1 top 400 px, no readable action in the first 6 s, first action 11.7 screens down, 17.3 screens, pinned 0.
- **Moves worth learning:** (1) numbered chapters (01, 02, 03) as the page spine; (2) code-style panels as product surfaces; (3) what not to do: a page with no action for 11 screens.
- **Informs:** step circles and chapter labels only. **Live check:** 200.

### 8. Aside
- **URL:** https://aside.com/ · country n/v (page says "Backed by Y Combinator") · tier: AI browser, free download.
- **Source:** recent.design catalog, category AI (listing data only, no tags). Award: none claimed.
- **Measured at 390:** H1 and "Send download link" readable at 0.6 s, action top 322 px, 8.7 screens, pinned 0.
- **Moves worth learning:** (1) a soft sky gradient behind the H1 with the app window rising under the single button (filmstrip, verified); (2) one solid dark button and nothing else in screen 1; (3) a benchmark bar list as the proof block (filmstrip).
- **Informs:** the hero composition. **Live check:** 200.

### 9. Mintlify
- **URL:** https://www.mintlify.com/ · country n/v · tier: developer SaaS.
- **Source:** recent.design catalog, category AI. Award: none claimed.
- **Measured at 390:** readable at 0.9 s, action "Get started" top 366 px, 16.7 screens, longest stretch without the action 12 screens, pinned 0.
- **Moves worth learning:** (1) the product window peeks in under the buttons, cropped, so the screen shows the real UI with the button clear; (2) a logo wall straight after the hero (Viralfind has no logos, so use the real Reels instead); (3) thin green line-art waves as the only light.
- **Informs:** the hero, light without colour fills. **Live check:** 200.

### 10. Superpower
- **URL:** https://superpower.com/ · country n/v · price shown "$179" in the H1 (page text, verified).
- **Source:** recent.design catalog, category Health (adjacent: consumer membership). Award: none claimed.
- **Measured at 390:** headline readable only at 2.7 s (the first second is blank), action top 378 px, 12 screens, **2 screens pinned**.
- **Moves worth learning:** (1) a dark-to-light hero that makes the product feel premium; (2) a price in the H1 line; (3) a negative: the entry delay and the pinned stretch are exactly what Viralfind's brief forbids.
- **Informs:** what to leave out. **Live check:** 200.

### 11. Amie
- **URL:** https://amie.so/ · country n/v.
- **Source:** recent.design catalog, category Product. Award: none claimed.
- **Measured at 390:** no readable headline in the first 6 s, action "Get started" top 398 px, 17.9 screens, longest stretch without the action 7 screens, pinned 0.
- **Moves worth learning:** (1) calm, large type on soft surfaces; (2) product cards in layers. The slow headline is a negative for this brief.
- **Informs:** card layering. **Live check:** 200.

### Considered and excluded
| Site | Why excluded |
|---|---|
| Full-bleed AI video heroes (Digitwist-style video, Bloom video, Asme, Aethera, Yacht Club) used as written | A 1.5 to 4 MB loop behind the H1 on Indian 4G and low-end Android; dark scenes fight the light page and the live site's own palette; poster-only is the most they can give |
| motionsites `rivr-hero`, `convix-software-hero` | Poster read: scene-led, product not shown, so below the floor on components |
| Viralfind competitor (BRIEF-v5 §D) | Written as "competitor A" only; not measured here, so it adds no row |
| Awwwards, FWA, CSSDA winners | Not opened this round; no award is claimed. A later pass can add them |

---

## Synthesis: moves for the Viralfind home, phone, 390 px

Rule applied: any move that holds the scroll before the first action, or covers the H1 or the button in screen 1, is ❌.

| # | Move | Seen in | Fit on mobile |
|---|---|---|---|
| 1 | Glow and concentric arcs behind the H1, behind not over it (CSS) | Optimus, Aside, Rohit's draft | ✅ pure CSS, under the text, no scroll, keeps H1 and button at 324 px |
| 2 | Product window rising from the bottom edge under the button | Neuralyn, Aside, Mintlify | ✅ it is the live hero; the window starts in screen 1 and the button stays above it |
| 3 | Layered surfaces: panel, card, chip, soft shadow and a 1 px light border | Bloom, Rohit's draft, Neuralyn | ✅ depth with no media cost; gives the demo window its "app" look |
| 4 | Stark palette: navy and cobalt only, with light bands | Digitwist, Optimus | ✅ already the brand; keep one solid cobalt action per screen |
| 5 | Grain band from the white section into a navy band | Vitara | ✅ one small PNG, below the first section, no motion |
| 6 | Chaptered worlds: numbered chapters on alternating bands | Mindloop, Agentic | ✅ the page is already bands; add chapter numbers, no pinning |
| 7 | App-like tab transition inside the demo (cross-fade or View Transition when the tab changes) | motion-dev catalog (View Transitions, `animateView`) | ✅ if all 7 screens are reachable without a sideways swipe (D4); ⚠️ if they stay in a side-scroll row |
| 8 | Scroll-driven re-sort of the Reels list, played once, nothing held | our own use of CSS scroll-driven animation or Flip (motion-dev §Verdict) | ✅ below screen 1 and in flow; ❌ if it is tied to a pinned section |
| 9 | Kinetic type: one phrase, one-time split reveal, finished by 1.5 s | techniques.md #4, Neuralyn | ⚠️ only on a section H2; ❌ on the H1, which must be readable by 1.5 s and is "Go viral. Grow faster." |
| 10 | Italic serif accent word in a sans H1 | Neuralyn, Bloom, Digitwist | ⚠️ the live site's type pair stays; at most italic on one H2 word in the same family |
| 11 | Liquid-glass header and cards | Bloom, techniques.md #3 | ⚠️ keep the floating pill header (Rohit's floor), blur at most 8 px, on navy bands only, solid fallback; no blur over the demo |
| 12 | Dark prompt card with a paste field in the hero | Vitara, Opus, Quso | ⚠️ it makes a second action beside Get early access (D1); allowed only inside the Reel Intelligence tab of the demo |
| 13 | Full-bleed AI video loop behind the hero | Digitwist, Bloom, Mindloop | ❌ weight on Indian 4G, hides the product and fights the light palette |
| 14 | Pinned scroll scene or scroll-jacked story | Superpower (2 pinned screens) | ❌ holds the scroll before and between actions; the plan allows 0 |
| 15 | Hero word morph or intro that delays the H1 | Optimus, Superpower (2.7 s, blank first second) | ❌ H1 and button must read by 1.5 s |
| 16 | A card or text block over the H1 or the button in screen 1 (glass hero panels) | Bloom | ❌ covers the H1 or the action |
| 17 | Hover and press effects on the action | all | ⚠️ only inside `@media (hover: hover)`, hover and pressed fills 3:1 or more against navy, white and pale grounds; touch devices get a pressed look that clears when the sheet closes (PM D2, the owner's hover report) |

---

## Verdict

**Viralfind needs both: the clarity it already has and a signature moment on top of it.** The sell benchmark says the first screen is already ahead (button at 324 px, 0 pinned), so the futuristic register must be added around that screen, never in front of it.

**The one signature moment: "The Re-sort".** In the hero's demo window, on the Explore list, the Reels start in the order of raw views and, once, re-order themselves into the order of outlier score. The 555K Reel (normally 97K, 5.7x) rises above the 1.4M one (normally 271K, 5.2x), and the multiplier badges light up as each Reel settles. Numbers and Reels come from `source/facts/samples.json` (see `heroProducts` in the plan). It shows the one difference the whole product rests on, in the product's own screen.
- **Where it sits:** in the demo window, beside the action: the window top starts in screen 1 and the H1 and button are static above it.
- **How it runs:** it starts after 1.5 s only when the window is at least half in view or on the first scroll, whichever is first; it takes about 1.2 s, plays once, and never loops. It does not hold or move the scroll. With `prefers-reduced-motion` the list simply shows the finished order. Nothing moves at rest (house rule: calm until touched).
- **Phone feel:** the same re-order on a touch screen; no hover needed.

**Supporting moves to own (all ✅ above):**
| Move | Where it lives without costing the sale |
|---|---|
| Glow and arcs behind the H1; layered navy-gradient frame around the window | The hero, which already shows the H1, "Get early access" at 324 px and the product |
| App-like tab transitions in the demo | Beside the action: the demo window, with all 7 screens reachable without a sideways swipe |
| Grain band, light to navy | Below the first screen, between hero and the first navy band |
| Chaptered worlds (numbered bands) and stark navy and cobalt palette | Below the first products (the feature, ranking and plan bands) |
| Kinetic type on section H2s, one split reveal each | Below the first screen only |

**Leave out:** video loops, pinned or scroll-jacked scenes, an H1 morph or entry animation, glass panels over the H1, a second paste-box action in the hero (all ❌ for this brand). Shoppable editorial does not apply: this is a landing page, and the real Reels are the editorial.

**Open for the art director:** every move above is read from posters and screenshots, not from the sites' code, so the build is original. No Indian futuristic reference exists in the catalogues checked; Zerodha is the only Indian benchmark and it teaches placement (a button at 529 px, 8.1 screens), not the look.
