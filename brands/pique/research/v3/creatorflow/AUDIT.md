# CreatorFlow (creatorflow.so): reference audit for Pique V3

Study only. We harvest section **patterns**. No assets, code, copy, numbers or claims from CreatorFlow go into Pique.
Captured 2026-11-15 · home + /pricing · 1440 and 390 · read-only (no logins, no form submits, no cart, no clicks on buy buttons).

**Evidence folder** `clients/pique/research/v3/creatorflow/`
| Folder | What is in it |
|---|---|
| `capture/` | ref-capture of home: `report.json` (stack, fonts, colours, sections, sticky), `text-visible.txt`, `sheet-desktop.jpg`, `sheet-phone.jpg`, `frames-desktop/s000–s031.jpg`, `frames-phone/s000–s036.jpg` |
| `capture-pricing/` | the same for /pricing |
| `shots/` | full-page `home-desktop.png`, `home-mobile.png`, `home-mobile-reduced.png`, `pricing-*.png`; hero timing `hero-desktop-t600…t8000.png`, `hero-phone-t600…t8000.png`; `mid-phone.png`, `mid-desktop.png`; `probe.json` (measured positions) |
| `lighthouse/` | `home-mobile.report.json` + `.html` (Lighthouse 12.8.2, mobile) |

> Note: in the full-page shots the reviews, Why, Features, FAQ and close sections render blank, because their scroll reveals never fire in a one-pass capture. Use the filmstrip frames for those sections. That is a capture artefact, not a site bug.

---

## 1. Scorecard at a glance

| Lens | Score | Verdict |
|---|---|---|
| **Pique design rubric** (8 dims × 5) | **27 / 40** | Below the Pique ship bar (32). Clean and competent, but the hero is something to watch, not something to do |
| **CRO checklist** (20 pts, adapted to a SaaS landing) | **14 / 20** | Below 17. ★ items failed: **5 Proof** (0.5), **11 Nothing invented** (0.5) |
| Lighthouse mobile | Perf **62** · A11y **95** · BP **100** · SEO **100** | LCP **7.7 s** · FCP 4.1 s · TBT 40 ms · CLS 0 · 1,177 KiB |

### Rubric breakdown (`clients/pique/design/RUBRIC.md` dimensions, applied to CreatorFlow)
| # | Dimension | /5 | Evidence |
|---|---|---|---|
| 1 | Brand (distinctiveness) | 3 | A tight system: lime `#d1fe17` + ink `#141414` + paper `#f4f4f5`, General Sans Headline + Geist, rounded "sheets" alternate dark and light (`report.json` backgrounds, fonts). Ownable? Only partly: wordmark-only logo, and the look is generic modern SaaS |
| 2 | Futuristic feel | 2 | The hero DM thread plays once in about 3 s, then sits still (`hero-desktop-t600.png` → `t3000.png`). Nothing is operable apart from the audience tabs. No WebGL, no scroll scenes (`report.json` triggers null, canvases 0) |
| 3 | Hierarchy and type | 4 | One focal point per screen. Every section uses the same split header (H2 left, explainer right). 1 H1 and 10 H2s (`probe.json`) |
| 4 | Product presentation | 4 | The product is shown as HTML-built Instagram UI in every section: DM threads, keyword chips, contacts, stats (`frames-desktop/s019.jpg`). Crisp, in context, always on brand |
| 5 | Mobile | 3 | Designed, not shrunk: sticky bottom CTA, swipe rails, no overflow (scrollW 390). But the product mock sits below the first screen, the cookie banner covers 46 % of it, and the before/after is split into a rail (`frames-phone/s017.jpg`) |
| 6 | Motion restraint | 4 | Short entrance eases (`ikUp 0.8s`, `ikMsg 0.45s`, `cubic-bezier(.16,1,.3,1)`), staggered badges, count-ups. Calm at rest. Reduced-motion shot reads fine (`home-mobile-reduced.png`) |
| 7 | Facts and claims | 3 | Some admirable honesty ("CreatorFlow does not check the follow"), but the dashboard numbers carry no "sample" label (3,412 DMs sent…) and the footer says the results shown come from "aggregated user data". 4.1/5 is shown with no review count. The "CTR doubled" quote can't be verified |
| 8 | Conversion clarity | 4 | One action ("Get Started Free") repeated 6× plus a sticky bar, every CTA tagged `data-cta`. Pricing stays off the home page, and nothing near the CTA reverses risk |
| | **Total** | **27** | |

### CRO checklist (390 first, then 1440)
| # | ★ | Item | Score | Evidence |
|---|---|---|---|---|
| 1 | ★ | 5-second test at 390 | 1 | Eyebrow "Instagram DM platform for creators" + H1 at 172–296 px + a subhead that names the mechanism + CTA at 438–488 px (`probe.json`, `hero-phone-t8000.png`) |
| 2 | ★ | One primary action per screen | 1 | Solid lime primary, ghost secondary; the header CTA does the same job |
| 3 | | CTA first screen, then sticky | 1 | Phone: hero CTA, then the `ik-sticky` bar (66 px, bottom 778–844) once the hero scrolls away (`mid-phone.png`). Desktop: no sticky header, and about 3,900 px with no CTA between how-it-works and the close |
| 4 | | CTA states the outcome | 0.5 | "Get Started Free" says the price but not the result. The secondary "See what you can do" is vague |
| 5 | ★ | Proof within one scroll of each ask | 0.5 | Trust strip under the hero and the close CTA (Meta Tech Provider · 4.1/5 Trustpilot · +35,000). The rating has no count (competitor notes say 14 reviews) and the quotes are unverifiable outcome claims |
| 6 | | Objections where they arise | 0.5 | "Meta's official API" in section 2. Safety, spam and ManyChat only inside the collapsed FAQ. DM limits are never explained on the home page |
| 7 | | Price before the ask | 0.5 | "Free" sits in the CTA, but the home page shows no plan price. Price only in the FAQ answer and on /pricing |
| 8 | | Risk reversal near the action | 0 | No "no card" or "cancel anytime" under any home CTA. The 14-day trial appears only on /pricing |
| 9 | ★ | Forms minimal and honest | 1 (n/a) | No form on the page. The CTA goes off-site to `/login` (href only, not followed) |
| 10 | | Contact paths real | 0.5 | Only a "Contact" link in the footer. No chat, email or WhatsApp visible |
| 11 | ★ | Nothing invented (labelled) | 0.5 | Sample dashboard numbers shown with no "sample" label in the hero, how-it-works, features and close |
| 12 | | Navigation short | 1 | 5 items + Login + CTA. Mega-menus |
| 13 | | Cards sell (use-case cards) | 1 | Each card = UI mock + keyword chip + verb title + one line (`frames-desktop/s006.jpg`) |
| 14 | | Product essentials, first screen | 1 (n/a) | Not a product page |
| 15 | | Speed | 0 | Perf 62, LCP 7.7 s (target ≤ 2.5 s) |
| 16 | | Thumb zone | 0.5 | Sticky bar sits in the thumb zone, but 24 of 132 phone tap targets are under 44 px. The header CTA is 40 px tall |
| 17 | | Findability ("pick your path") | 1 | Creators / Brands / Agencies tabs + 18 niche chips + use-case mega-menu |
| 18 | | No dead ends | 1 | Ends in the lime close CTA plus an 8-column footer |
| 19 | ★ | Signup flow measured (adapted) | 1 | All 8 CTAs carry `data-cta` (`home-hero`, `home-sticky`, `final-cta`…). GTM and Rewardful load (`page.html.txt`, LH third-party) |
| 20 | | Funnel accessibility | 0.5 | LH a11y 95, but `color-contrast` fails: white on `#3797f0` DM bubble = 3.06 : 1. No skip link found |
| | | **Total** | **14 / 20** | |

### The three numbers a founder feels
| # | Measured |
|---|---|
| 1 | On a phone, the product (the DM thread mock) **starts below the first 844 px screen**, so a cold visitor reads the promise but never sees the product (`hero-phone-t8000.png`) |
| 2 | On first visit the **cookie banner covers 388 of 844 px (46 %)** and sits on top of the hero CTA (banner top 456 px, CTA 438–488 px) (`probe.json`) |
| 3 | The **largest paint lands at 7.7 s on mobile**, and 81 % of that is render delay: 6 render-blocking CSS files (about 1.7 s) delay the hero subhead (LH `largest-contentful-paint-element`, `render-blocking-resources`) |

---

## 2. Stack fingerprint (for technique, not for copying)
| Item | Finding |
|---|---|
| Build | Server-rendered custom HTML/CSS (`ik-*` class system, `/css/frontend/ink/*.css`), jQuery. The `webflowIx2` hit is a false positive: `window.Webflow` is false |
| Motion | CSS keyframes + IntersectionObserver reveal (`.rv.is-in`). No GSAP, Lenis, Three or Lottie. 137 inline SVGs |
| Type | General Sans Headline 500–700 (display), Geist 400–700 (body) |
| Colour | Lime `#d1fe17` (gradient `#e0ff66 → #d1fe17 → #bfe80a` on buttons), ink `#141414`, paper `#f4f4f5` / `#fff`, IG blue `#3797f0` for DM bubbles |
| Weight | JS 549 KB (5), CSS 49 KB, fonts 125 KB, images 1.7 MB (47) · GTM 135 KB · CookieYes · Rewardful affiliate |
| SEO | Title "Instagram DM Automation: More Leads & Sales" · canonical · OG image · JSON-LD WebSite, Organization, SoftwareApplication, FAQPage, Breadcrumb · 0 imgs without alt (88) · huge footer of compare pages (vs ManyChat, LinkDM, SuperProfile, Wishlink, Stan, Linktree) and free tools |
| Extras | Exit-intent popup in the code (`cf_exit_popup_*` events). None appeared within 8 s on phone. Dismissible announcement bar (free course) |

---

## 3. Section inventory (home, in order)

| # | Section (id) | Job | Layout (1440) | Copy pattern (formula, not copy) | Interaction / motion | On 390 | Frame |
|---|---|---|---|---|---|---|---|
| 0 | Announcement bar | Side offer (free course) | Thin light bar, "New" pill, underlined link, ✕ | "New · Learn [category] with our free [asset] → Start" | Dismissible | Kept, shortened | `hero-desktop-t600.png` |
| 1 | Header | Navigate + convert | Wordmark · 5 items (3 mega-menus) · Login · lime CTA | — | Hover mega-menus | Wordmark + CTA + burger → full-screen menu | same |
| 2 | Hero `#hxHero` | Promise + proof + product | Split 55/45: eyebrow, 3-line H1, subhead, primary + ghost CTA, trust strip; tilted iPhone with an IG DM thread | Eyebrow "[Category] platform for [audience]" → H1 "More [outcome], [outcome] and [outcome] from [platform]" → subhead "[Easy] [category] that turns [inputs] into [outputs], on autopilot. Set it up once…" | Thread plays once (~3 s): comment with keyword chip → bot DM → link card → fan reply (`ikMsg` pops). Then still | Centred stack. Mock pushed under the fold. Cookie banner covers the CTA | `hero-desktop-t3000.png`, `frames-phone/s000.jpg` |
| 3 | Triggers `#triggers` | Where it works (Reels, posts, Stories, DMs) | Light rounded "sheet". Split header + 4 cards (photo + DM bubble, surface label, outcome title, line) | "[Category] auto-reply wherever people [intent]" · cards "[Surface] that [result]" | Reveal on enter | Swipe rail with card peek | `frames-desktop/s003.jpg`, `frames-phone/s004.jpg` |
| 4 | Use cases `#use-cases` | What you can do: keyword → outcome | Dark band, 3×2 cards, each a mini DM mock + coloured keyword chip; CTA right of header | "What you can do with [category]" · cards "Keyword: X" + verb title "[Verb] [object]" | Reveal | Rail + CTA under it | `frames-desktop/s006.jpg`, `frames-phone/s007.jpg` |
| 5 | Who `#who` | Self-select audience | Segmented tabs (Creators / Brands / Agencies) swap a big card (copy + IG profile + contacts "+3 today"); 18 niche chips below | "[Category] for [aud], [aud] and [aud]" + "Same tool, three different jobs. Pick yours" | **Tabs switch content** (`ikwRise`). Chips link to niche pages | Tabs kept. Card stacks, mock on top. Chips scroll sideways in 2 rows | `frames-desktop/s009.jpg`, `frames-phone/s009.jpg` |
| 6 | How it works `#how-it-works` | Lower the effort fear | Light sheet, 3 numbered cards with UI mocks (Connected ✓, post picker + keyword, 7-day stats) + CTA | "Go live with [category] in three steps" + "No flowcharts and no code. If you can [easy act], you can [do it]" | Reveal | Rail | `frames-desktop/s012.jpg`, `frames-phone/s013.jpg` |
| 7 | Social proof `#social-proof` | Trust | Dark. 3 big quote cards (avatar, handle, follower count) + Trustpilot panel (4.1, 3 reviews with name + country) | "[Brand] reviews from real creators" · quotes are short outcome lines | Reveal | Stacked | `frames-desktop/s014.jpg` |
| 8 | Why `#why` | Before / after: the pain of manual replies | Light sheet. Two cards side by side, the **same comment list**: "2h · no reply" vs "✓ DM sent"; ✕ / ✓ bullets; 3 benefit tiles below | "Stop [manual task] by hand" · "[Doing it by hand]" vs "With [brand]" | "DM sent" badges pop in one by one | **After card becomes a rail item off-screen**: the comparison is lost | `frames-desktop/s016.jpg`, `frames-phone/s017.jpg` |
| 9 | Features `#features` | Depth for evaluators | Dark bento: 2 large (Analytics with country bars, Email Gate) + 3 medium (Follow Gate, Rewind, Workspaces) + 8 icon-list items | "Everything you need to [job]" · each tile "[Feature name]" + one plain line | Count-ups, reveal | Rail of big tiles + 2-column icon list | `frames-desktop/s019.jpg`, `frames-phone/s020.jpg` |
| 10 | FAQ `#faq` | Objections | Sticky left header + 8 accordions (safety, cost, vs ManyChat, spam, emails…) | "Your [category] questions, answered" | Accordion; sticky side title | Stacked | `frames-desktop/s022.jpg` |
| 11 | Close CTA `.ik-close` | Final ask | Full-bleed lime rounded panel: H2, sub with "under 2 minutes", dark primary + outline "Compare plans", trust strip; right: dashboard card | "Turn your next [unit of work] into [outcomes]" | Numbers count up (3,268 → 3,412), comment chip pops in (`ikCf 1.1s`) | Stacked, card below | `frames-desktop/s022.jpg` → `s023.jpg` |
| 12 | Footer | SEO + navigation | 8 link columns (product, solutions, use cases, resources, free tools, **compare**, industries, company), Meta disclaimer, giant wordmark | — | — | Accordions | `frames-desktop/s026.jpg` |

**/pricing (for later):** H1 "Flat monthly price. No fees per contact." + trust strip → monthly/yearly toggle ("Save 20%") → 3 plan cards with strike-through yearly price → DM add-on packs + agency "email us" → **"Your plan in 3 clicks"** recommender (3 chip questions → answer panel) → feature compare table with a highlighted column → reviews → pricing FAQ (`shots/pricing-desktop.png`, `capture-pricing/`).

---

## 4. What works (ranked)

| # | What | Why it works | Screenshot |
|---|---|---|---|
| 1 | **The product is shown as Instagram UI, everywhere**: DM threads, keyword chips, profile, contacts, stats, all built in HTML | The visitor sees the exact moment the product creates (comment → DM) in the platform they already know. No feature-speak is needed | `hero-desktop-t3000.png`, `frames-desktop/s006.jpg` |
| 2 | **Before / after on the same comment list** ("2h · no reply" vs "✓ DM sent") | The value prop in one glance, and the staggered "DM sent" pop gives it a payoff | `frames-desktop/s016.jpg` |
| 3 | **Keyword-as-use-case cards** (LINK, GUIDE, CODE, COACH, WIN) | Teaches the mechanic and the outcomes at once. Each card is a recipe the visitor can copy | `frames-desktop/s006.jpg` |
| 4 | **One action, repeated, plus a phone sticky bar**, every CTA tagged `data-cta` | Zero ambiguity, measured funnel, always within thumb reach on a phone | `mid-phone.png` |
| 5 | **Close CTA as a lime panel with a dashboard that counts up** | Ends on the result (numbers) rather than on a form. The colour shift marks "this is the ask" | `frames-desktop/s023.jpg` |
| 6 | Audience tabs + niche chips ("same tool, three jobs") | Self-selection without separate pages. The chips feed SEO landing pages | `frames-desktop/s009.jpg` |
| 7 | Honest microcopy ("CreatorFlow does not check the follow", "If Instagram changes its rules, the emails you collected stay with you") | Builds trust by naming limits, a rare move in this category | `frames-desktop/s019.jpg`, `s016.jpg` |
| 8 | Strong SEO scaffolding: FAQPage schema, compare pages vs every rival, free tools | Captures "X vs ManyChat" and "alternative" search intent | `frames-desktop/s026.jpg` |

## 5. What breaks (ranked; phone issues marked 📱)

| # | Sev | What | Evidence | What Pique does instead |
|---|---|---|---|---|
| 1 | HIGH 📱 | The product is not in the first phone screen. The DM mock is pushed under the CTA and below 844 px | `hero-phone-t8000.png`, `probe.json` (CTA 438–488) | The keyword demo *is* the first screen on phone |
| 2 | HIGH 📱 | The cookie banner takes 46 % of the first phone screen and covers the hero CTA | `probe.json` (banner 456–844), `home-mobile.png` | A slim bottom consent bar (≤ 120 px) that never sits on the CTA |
| 3 | HIGH | Slow first paint: LCP 7.7 s, FCP 4.1 s on mobile. 6 render-blocking CSS files, 614 KiB of oversized images | LH `largest-contentful-paint-element`, `render-blocking-resources`, `uses-responsive-images` | Inline critical CSS, one stylesheet, AVIF at true sizes; target LCP ≤ 2.5 s |
| 4 | HIGH | Sample numbers presented as if real (3,412 DMs, 1,284 leads, 9.4 % CTR), and the footer says the results come from "aggregated user data" | `frames-desktop/s023.jpg`, `text-visible.txt` footer | Every counter tagged **SAMPLE** inside a UI mock (`brand.json` `ui_mock` rule) |
| 5 | MED 📱 | The before/after becomes a swipe rail on phone. The "With CreatorFlow" half is off-screen, so the comparison never lands | `frames-phone/s017.jpg` | One card that flips or toggles between "by hand" and "with Pique" in place |
| 6 | MED | The hero is something to watch. The thread plays once in about 3 s, then nothing invites a touch | `hero-desktop-t600.png` → `t3000.png` | A demo the visitor operates: type the keyword, see the DMs fire (RUBRIC dim 2) |
| 7 | MED | No risk reversal or price near any home CTA ("free", but free how? card? limits?). The 14-day trial exists only on /pricing | `text-visible.txt` | "Free plan · no card" style line under the CTA (only once Pique confirms the facts) |
| 8 | MED | Proof is thin. 4.1/5 shown with no count. Quotes are outcome claims ("CTR doubled") with no source | `frames-desktop/s014.jpg` | Pre-launch Pique uses no reviews at all: founder note, waitlist and the visible demo instead |
| 9 | LOW 📱 | 24 of 132 phone tap targets under 44 px, header CTA 40 px tall. DM bubble contrast 3.06 : 1 | `probe.json`, LH `color-contrast` | 44 px minimum; ink text on lime, never white on IG blue for body copy |
| 10 | LOW | Desktop has no sticky header, and about 3,900 px separate two CTAs (how-it-works → close) | `probe.json` desktop CTAs | A compact sticky header CTA after the hero |
| 11 | LOW | Repetitive split headers in 9 of 10 sections, and the sections feel templated by the end | `sheet-desktop.jpg` | Vary the rhythm: chapter numbers 01 Engage / 02 Capture / 03 Convert |

## ⚠ Brand collision to note for Pique
CreatorFlow already owns **lime `#d1fe17` on near-black + paper**, and it uses **lime keyword chips as highlighter marks** on GUIDE/LINK. That is Pique's rejected V1 palette, and it is the core of the V2 "Piqued" idea (the lime highlighter marks a matched keyword). Pique has to differentiate clearly: a different lime hue and texture (a real ink highlighter stroke, not a pill chip), paper-first pages, and ink type. Never a lime full-bleed CTA panel, which is CreatorFlow's close.

---

## 6. Harvest candidates for Pique (patterns only)

| # | Pattern | Why it's worth learning | What Pique does better |
|---|---|---|---|
| 1 | **Hero Instagram thread that plays the core loop** (comment with keyword → DM → link card → fan reply) | It is the clearest one-glance explanation of comment-to-DM in the category | Make it **operable**: the visitor types or taps the keyword and every matching SAMPLE comment is answered in under 1 s. Auto-plays after 3 s idle. It sits **in the first phone screen**, and every element is labelled SAMPLE |
| 2 | **Before / after on the same comment list** with staggered "DM sent" badges | Shows the pain and the fix with zero words | **One card, one toggle** ("By hand ↔ With Pique") that works on phone without a rail. Ties to chapter 01 Engage |
| 3 | **Keyword-recipe cards** (keyword chip → outcome verb → mini DM) | Teaches the mechanic and gives the visitor a recipe to copy | Map to Pique's own features (freebie delivery, lead capture, link delivery) and audiences (educators, coaches, product sellers). Tapping a card loads that keyword into the hero demo |
| 4 | **Close CTA with a live-ish dashboard count-up** | Ending on outcomes is stronger than ending on a form | Use the brief's own "Campaign Snapshot · Last 7 days" mock (1,248 / 1,103 / 312 / 189) tagged **SAMPLE**, in Pique's paper and ink world, not a lime slab |
| 5 | **"Same tool, different jobs" audience tabs** | Self-selection without extra pages, cheap to build | 4 tabs from `brand.json` audience. Each tab swaps the hero demo's sample creator and comments (story stays live, not a static card) |
| 6 | **Pricing "your plan in 3 clicks" recommender** (/pricing) | Removes plan anxiety. It suits Pique's freemium → creator → team model | Later, once prices are confirmed: placeholders until then. Pair it with the "India-friendly pricing" positioning (INR first) |

Also worth borrowing as a principle: **honest-limit microcopy** ("does not check the follow"). It builds trust, and it fits Pique's no-invented-claims rule.
