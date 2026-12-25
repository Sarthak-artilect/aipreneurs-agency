# Audit: Home (reference manychat.com → what Pique must beat)

> Special case. Pique (usepique.io) is unlaunched and has no live site. This audits **manychat.com's home page** as the category benchmark Pique's sales page must beat.
> Pique facts come only from `source/brand.json` (from `brief/pique-brief.png`). Nothing ManyChat claims (users, partner badges, channels, testimonials) belongs to Pique.

## Evidence base and limits

| Input | Path | Note |
|---|---|---|
| Structure, fonts, palette, section order | `source/content/reference-manychat-home.md` | Read once in a real browser, 2026-11-10 |
| Hero at desktop | `audit/before/manychat-hero.jpg` | ~735 px capture of a 1470 px viewport |
| Pinned use-case chapter | `audit/before/manychat-features.jpg` | |
| Before/after inbox | `audit/before/manychat-before-after.jpg` | |
| Crawl | `source/BLOCKERS.md` | Crawler got 403 (Cloudflare). Not bypassed. WebFetch also returned 403 (this audit). |
| Lighthouse | none | **No Lighthouse report exists.** Performance is judged from what the screenshots show only. |
| Phone (390) capture | none | **No mobile screenshot exists.** Mobile findings are risks, not observations. |
| Title, meta, OG, schema | none | Not verifiable without the HTML. Section 5 states Pique's requirements instead. |

## 1. Purpose

| | ManyChat (observed) | Pique (needed) |
|---|---|---|
| Visitor's job | Understand the tool, sign up | Understand comment→DM in 5 seconds, trust it, **join the waitlist** |
| Status | Live product, free sign-up | "Coming soon" (`brand.json`.status). No sign-up exists. |
| Audience | Broad: creators, brands, agencies (nav "Agencies") | Creators/educators, coaches/consultants, digital product sellers, small creator-led brands (`brand.json`.audience) |

## 2. Content and voice

| Area | ManyChat | Verdict | Evidence |
|---|---|---|---|
| Hero headline | "Social smarter, not harder." Clever but doesn't name the mechanism | Weak | `manychat-hero.jpg` |
| Clearest line | "Turn comments into conversations that sell" sits in section 4, not the hero | Buried | `manychat-features.jpg` |
| Voice | Playful, punchy ("Boom — wallets open…", "All work and no play / Less grind and more pay") | Strong, worth matching in energy | `manychat-features.jpg`, `manychat-before-after.jpg` |
| Pains | Concrete: "Copy-pasting the same reply 417 times", "Losing hot leads in endless DMs" | Strong | `manychat-before-after.jpg` |
| Scope | 4 channels, 4 use cases, templates, agencies: many stories at once | Diluted | reference §4, §5, §7 |

Pique's own copy (`brand.json`): headline "Turn audience interest into growth." is also abstract. The subhead and the 3 steps carry the mechanism. Pique must pair the headline with a literal mechanism line from the brief (e.g. step 1–2: "A viewer comments on a post or Reel → Pique sends the right DM, resource, or link instantly").

## 3. Visual design

| Area | ManyChat | Verdict | Evidence |
|---|---|---|---|
| Display type | Heavy condensed display (Rooftop), big, confident | Keep the confidence | `manychat-hero.jpg` |
| Body / labels | CoFo Sans Mono in caps for nav, buttons and list rows | Hard to read in rows | `manychat-before-after.jpg` |
| Colour | White + black, signal-yellow chapter, green "after" card, magenta CTA, indigo | Bold, but 5 accents compete | reference palette line |
| Hero image | Stock-style photo of a relaxed man; product reduced to one purple DM bubble at the bottom edge | Doesn't show the product | `manychat-hero.jpg` |
| Product mock | Phone with IG post + comment thread, in section 4 | Best visual on the page | `manychat-features.jpg` |
| Before/after | Two big cards, grey vs green, tick lists | Clear contrast | `manychat-before-after.jpg` |

Pique theme (`brand.json`.visual): near-black, lime glow, glass cards, rounded geometric sans, phone "Campaign Snapshot". No photography exists, so the product UI *is* the imagery.

## 4. UX and conversion

| Area | ManyChat | Verdict | Evidence |
|---|---|---|---|
| Nav | Product, Solutions, Agencies, Pricing, Resources, Log in, Get started | Fine for a mature product; too much for a one-page pre-launch | `manychat-hero.jpg` |
| CTA | "GET STARTED" in nav + hero, and repeated through the page (triple repeats noted) | Repetitive, same label, no reason to click given each time | reference "weak spots"; `manychat-hero.jpg` |
| First screen | Cookie banner covers about a third of the viewport, hiding the DM bubble and CTA zone | Blocks the hook | all three screenshots |
| Proof | Testimonial marquee with follower counts, "1M+ creators" | Strong for them; **Pique has none and must not imitate** | reference §3 |
| Fear handling | FAQ answers account safety ("will I get banned") | Good | reference §9 |
| Onboarding | 3 steps: sign up, connect, go live | Good | reference §8 |
| Pricing | Nav link only, not on the home page | Missing on page | reference §1 |
| Length | ~15,800 px at 1470 wide, 10 sections | Too long for one decision | reference header |
| Mobile | Not captured. Pinned chapter (§4) and marquee are common phone failure points | Unverified risk | reference §3, §4 |

## 5. Technical SEO (Pique requirements; ManyChat not verifiable)

| Item | Pique must ship |
|---|---|
| `<title>` | "Pique — Instagram comment-to-DM for creators" style, ≤ 60 chars, not "Home" |
| Meta description | Mechanism + audience + "Coming soon / join the waitlist", ≤ 155 chars |
| OG/Twitter image | 1200×630 of the hero phone (Campaign Snapshot, labelled sample) |
| Canonical | `https://usepique.io/` |
| Headings | One H1 (the headline), H2 per section, no headings used for styling |
| Structured data | `Organization` + `WebSite`. `SoftwareApplication` only without `offers`/`aggregateRating` until real prices and reviews exist |
| Alt text | Every UI mock described; decorative glows `aria-hidden` |
| Indexing | Pre-launch page indexable; waitlist thank-you state `noindex` |

## 6. Performance

No Lighthouse report exists for manychat.com (403) and none was run. Observed only: full-bleed photo hero, a moving testimonial marquee and a consent manager script on first load (`manychat-hero.jpg`). Pique budget: mobile LCP < 2.5 s, CLS < 0.05, no photo hero (HTML/SVG UI), fonts ≤ 2 families with `font-display: swap`, total JS for motion only.

## 7. Issues (what Pique's page must do better)

| ID | Sev | Issue on ManyChat | Evidence | Fix for Pique |
|---|---|---|---|---|
| H-1 | Critical | Hero shows a stock photo, not the product; the only product hint is one DM bubble at the bottom edge | `manychat-hero.jpg` | Hero = the product: a phone where a comment ("keyword") arrives, the DM with a link fires, then Campaign Snapshot counts up. Numbers labelled "Sample". |
| H-2 | Critical | The comment→DM mechanism is one of 4 swapping use cases in a pinned chapter (section 4), never stated in the hero | `manychat-features.jpg`, reference §2, §4 | State the mechanism above the fold in one line, then the brief's 3 steps Engage → Capture → Convert, synced to the hero demo. One mechanism, told once, clearly. |
| H-3 | High | Page ~15,800 px, 10 sections; the decision is spread thin | reference header, section list | ≤ 8 sections, ~6–7 screens at 1440. Order: hero demo, problem→solution, 3 steps, features, who it's for, why Pique, plans, FAQ + waitlist. |
| H-4 | High | Same "GET STARTED" label repeated (nav, hero, and repeated down the page) with no new reason each time | reference weak spots; `manychat-hero.jpg` | One action, one label: "Join the waitlist". Nav button + hero form + final block, and a sticky bar on phones. Each repeat preceded by a new reason. |
| H-5 | High | Trust leans on big self-reported claims and a testimonial marquee Pique cannot match honestly | reference §3 | Trust without fake proof: show the real UI, label samples, show the plan shape, answer the safety FAQ, "Founding creators" waitlist line. No counts, logos, stars or partner badges. |
| H-6 | High | Cookie banner covers ~⅓ of the first screen on every capture | all three screenshots | Pre-launch page sets no non-essential cookies, so no banner; if analytics needs consent, a small corner card that never covers the hero CTA. |
| H-7 | Medium | Mono caps used for list rows and buttons; slow to read | `manychat-before-after.jpg` | Mono only for short labels (≤ 3 words, e.g. "SAMPLE", "STEP 1"). Body in sentence-case sans ≥ 16 px. |
| H-8 | Medium | Channel sprawl (IG, WhatsApp, TikTok, Messenger) and an agencies track dilute the creator story | reference §1, §5 | Instagram only (brief says "post or Reel"). Say the focus as a strength: "Built for creator conversions, not generic chat automation" (`brand.json`.why_it_wins). Other channels `[needs client input]`. |
| H-9 | Medium | Before/after is the strongest persuasion block but sits in section 6 of 10 | reference §6, `manychat-before-after.jpg` | Put Pique's Problem → Solution contrast (brief's 4 pains vs the solution) directly after the hero. |
| H-10 | Medium | Phone experience unverified; pinned chapter + marquee are known phone failure points | no 390 capture; reference §3–4 | Phone-first build: demo plays in view, no pinned horizontal travel < 768 px, swipe rails for features, motion parity per `library/motion/MOBILE-PARITY.md`. Capture 390 before/after. |
| H-11 | Medium | No pricing on the home page | reference §1 | Plans block with the brief's shape: Freemium entry / Creator plans / Team & agency, prices `[needs client input]`. "India-friendly" needs a real number before it is claimed loudly. |
| H-12 | Medium | Five accent colours compete (yellow, green, indigo, magenta, black) | reference palette line | One accent: lime glow on near-black, used for the CTA, the "growth" word and the live state of the demo only. |
| H-13 | Low | SEO basics unverifiable for the reference | `source/BLOCKERS.md` | Ship section 5 checklist on day one. |
| H-14 | Low | No Lighthouse data; photo hero + marquee + consent script likely heavy | `manychat-hero.jpg`; no report | Hold section 6 budget; run Lighthouse on the preview in Run B. |
