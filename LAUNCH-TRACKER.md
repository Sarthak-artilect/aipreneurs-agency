# Launch tracker — The AiPreneurs, 10–17 Dec 2026

> Status: **PROPOSED, waiting for owner approval** (2026-12-10). Nothing here is authorised to build, deploy or send until the owner says so.
> **Update, 2026-12-10 (later the same day):** the owner narrowed the sprint to one P0, the hero (section 2a). The review package is out for Rohit's pick. **The hero is not approved.** Decisions D1, D2, D4 to D8, the prospect shortlist and deployment are unchanged and still pending.
>
> **Update, 2026-12-11:** the owner chose Version C only and asked for one finished prototype. **Version C, final review** is built, checked and published for Rohit (section 2a). **The hero is still not approved: Rohit has not approved it.** Nothing is deployed. Decisions D1, D2, D4 to D8, the prospect shortlist and deployment are unchanged and still pending.

> **Update, 2026-12-11 (evening), refinement pass on the owner's brief:** the owner is happy with the Version C direction and asked for a quality pass, not a redesign. Done and live on a **second review link, https://the-aipreneurs-hero-c-v2.vercel.app** (new Vercel project; the first link is untouched, as Rohit saw it): the animation that ran too fast after a tab switch is found and fixed (one loop was started twice), the TODAY / NEXT / AHEAD watermark is lighter and smaller, the stage now goes black → white (from Next through Converse) → green (Ahead), and the page has one spacing and heading scale. Section 2a has the detail and `clients/the-aipreneurs/design/hero-lab/REFINEMENT-2026-12-11.md` the full report. **Still not approved by Rohit.** Nothing on the production site changed.
> **Update, 2026-12-23 evening, v4 (owner's brief "Final Hero, Navigation & Premium Visual Refinements"), same link https://the-aipreneurs-v3.vercel.app redeployed:** the opening headline glitch found and fixed (line masks clipped the display face; the title now arrives as one piece) and the headline is "We put AI to work for growing brands."; one pass of light over the supporting line and the call line (the thatworks.agency technique, measured, adapted: our ink, a lighter band, one pass, off with reduced motion); the mark wakes on hover or tap (its three chevrons switch on in turn, as the gates do); the nav's picture tiles are gone (rows in two columns); Version C's repeated opening beat and its scroll share are gone, the stage opens on Today; Build and Converse carry the owner's words; the room runs **white (Today) → black (Build, Automate, Converse) → the green gradient (Ahead)**. Checked locally and on the live link. Report `clients/the-aipreneurs/design/hero-lab/REFINEMENT-2026-12-23-v4.md`. Recoverable: tag `hero-c-review-4-base` = v3 before this pass. **Still not approved by Rohit.**
> **Update, 2026-12-23, v3 (owner's brief "Premium White Homepage, Hero & Navigation Refinement"):** a new version on a **new link, https://the-aipreneurs-v3.vercel.app** (new Vercel project `the-aipreneurs-v3`; v2, v1 and production untouched; tag `hero-c-review-3-base` = v2's code). White-first page: a new first screen with the green mark as a live 3D object (three.js, the brand's own chevrons and greens, pointer-responsive, PNG still first; no paid generation), the headline, the supporting line and "Book a free 30-minute call"; a glass pill nav with integrated Services / Our Work / Company dropdowns (hover, click, keyboard, phone sheet); Version C on white with simplified beats; the "Stay three steps ahead" film and the team section's newsletter / statistics removed; a white offer section; process, FAQ and read-more on paper. Checked on the live link (whole page desk + phone, loop count, nav, reduced motion). Report `clients/the-aipreneurs/design/hero-lab/REFINEMENT-2026-12-23.md`. **Still not approved by Rohit.** Open: the headline (two candidates), one CTA label across the page.
> Source brief: `clients/the-aipreneurs/intake/GPT_BRIEF (1).md` (bridge copy: `gpt/imports/unidentified-7dc08e21.md`, state `rejected` on format).
> Facts below were read from the workspace on 2026-12-10. Per-brand truth stays in each brand's own folder; this file is the one place to see the whole sprint.

Legend: P0 = blocks launch or the first send · P1 = needed inside the sprint · P2 = can follow launch.
Status: ⬜ not started · 🟨 partly done · ✅ done · ⛔ blocked on a decision.

## 1. Owner decisions (everything else waits on these)

| ID | Decision | Options | Blocks |
|---|---|---|---|
| D1 | Where the agency site goes live | A. theaipreneurs.com (today it redirects to the School) · B. a subdomain · C. stay on the Vercel link for this sprint | A1, A7 |
| D2 | Booking route at launch | A. calendar link (owner supplies Cal.com / Calendly / Google) · B. WhatsApp prefill, as built | A3 |
| D3 | Hero: approve Version C, final review (section 2a) | Owner chose C on 11 Dec ("proceeding exclusively with Version C"); A and B are kept but no longer in the running. One finished prototype is ready. **Not decided: Rohit approves or sends back** | A4 |
| D4 | The five prospects | Proposed: Only What's Needed, Kritika Khurana Jewels, Mishmash Naturals, PureFlow, ExclusiveLane (bench: Recode Studios, Sarkar, bnbme) | P1–P5 |
| D5 | Was the KK deck v4 sent on 26 Nov? | Yes (then KK is a follow-up) · No | P2 |
| D6 | Who approves, and when | Rohit's review slots this week | A8, P0, P1 |
| D7 | Commit the green site (untracked today) | Yes, in its own repo `the-aipreneurs-revamp` · No | A2 |
| D8 | Who finds each prospect's contact | Owner · Claude researches public business contacts for owner check | O1 |

## 2. Agency site (green version, `../the-aipreneurs-revamp/clients/the-aipreneurs-green/`)

| ID | Pri | Blocker | Status | Work left | Depends on | Owner | Accepted when |
|---|---|---|---|---|---|---|---|
| A1 | P0 | Domain and host | ⛔ | Pick domain; point DNS; choose host (Vercel today; Cloudflare Pages was decided 28 Oct for the dropped build) | D1 | Owner → Claude | Domain opens the agency site over HTTPS; the School's own address still works |
| A2 | P0 | Green build is not in git | ⛔ | One commit of the green folder in its own repo. ~10 min | D7 | Claude | `git status` clean in `the-aipreneurs-revamp`; a tag marks the pre-launch state |
| A3 | P0 | Booking route | ⛔ | No calendar link since 28 Oct (`missing.md` H1). Every CTA opens a WhatsApp prefill. Swap one value (`bookingUrl`) once a link exists | D2 | Owner → Claude | Every "Book a free audit" button reaches a working booking on a 390 px phone and on desktop; one test booking arrives |
| A4 | P0 | Hero | 🟨 ⛔ | Version C, final review built and checked on 11 Dec (section 2a). Waiting for Rohit's approval. Then: one build pass into the green site (its own repo), its review loop, real-phone check. No generated media used or needed | D3, D6 | Rohit → owner → Claude | Rohit explicitly approves the final review on desktop and phone, wording included; fact check passes; reduced motion works; checked on a real iPhone and Android phone before go-live |
| A5 | P0 | Claims on the page | 🟨 | Confirm or remove three lines: "Weekly" newsletter (findmeai.io did not resolve on 23 Nov), the School line (draft), "82K+" (dated count). Correction (10 Dec): "You leave with your first three steps." is already live in the offer section, so it is not a new promise; owner to confirm it stays | Owner | Owner → Claude | Fact-checker passes; every claim traces to `source/` |
| A6 | P1 | Legal minimum | ⬜ | Legal name, GSTIN, privacy and terms (`missing.md` M5) | Owner | Owner → Claude | Footer and privacy page carry real details, no placeholder |
| A7 | P1 | Production hygiene | ⬜ | Remove noindex; robots, sitemap, 404, OG image; analytics ids (`missing.md` M9) | A1 | Claude | Lighthouse mobile ≥ 85; no console errors; CTA click event fires |
| A8 | P0 | Go-live approval | ⬜ | Rohit and owner look at the production preview on a phone | A3, A4, A5 | Rohit + owner | A dated "go" line in the brief's decision log |

Already done (do not redo): green home and contact built, gate PASS on home (23 Nov), header, trust and page-audit passes, phone fit checked at 390 and 320 px, preview live at the-aipreneurs-green.vercel.app.

## 2a. Hero P0 (owner instruction, 10 Dec): research, three prototypes, review package

> State: **v4, the white homepage refined (23 Dec evening), waiting for Rohit's approval. Not approved.** Three review links: v3 (white page, logo hero, pill nav), v2 (refined Version C) and v1 (as first shown). Nothing deployed to production. The live green site and its (uncommitted) folder were not touched; all work is in `clients/the-aipreneurs/design/hero-lab/`.

| Item | Status | Where |
|---|---|---|
| Review page: baseline, A, B, C, recordings, trade-off table, recommendation, open points, references, checks | ✅ | https://claude.ai/artifact/8S53Q2XfZ3mTvDJkMnYaS4 (private to the owner) · local `hero-lab/index.html` |
| A, The mark is the map (cover kept; chevrons tell Today, Next, Ahead on touch) | ✅ built and checked | `hero-lab/a/` |
| B, Switch it on (who, what, proof and store field on the first screen; sample store with three switches) | ✅ built and checked | `hero-lab/b/` |
| C, The line (order line, three gates switch on and close into the logo; scroll-driven) | ✅ built and checked · recommended | `hero-lab/c/` |
| Reference study, 15 sites, 14 inspected | ✅ (Locomotive blocked by a human check) | `hero-lab/research/REFERENCES.md`, `references.json`, `shots/` |
| Recordings, 8 clips (baseline, A, B, C on desktop and phone) | ✅ | `hero-lab/rec/` |
| Owner's pick: Version C only (11 Dec) | ✅ owner | this tracker, D3 |
| **Version C, final review**: one working prototype, review page, 2 recordings, 16 screenshots | ✅ built and checked 11 Dec | https://claude.ai/artifact/Tov8ioeKL666cVsiUNjw6x (private to the owner) · local `hero-lab/c-final/index.html`, `hero-lab/final-review.html`, `hero-lab/rec/c-final-*.mp4`, `hero-lab/shots/cf-*.jpg` |
| Public review link (owner asked for it on his Vercel, 11 Dec) | ✅ live, noindex · **full website** | https://the-aipreneurs-hero-c.vercel.app · new Vercel project `the-aipreneurs-hero-c` (team Articlect), separate from `the-aipreneurs-green`. First upload was the hero alone; since 11 Dec evening it serves the whole website with the Version C hero (next row). **Not the production site, and not an approval** |
| **Full website with the Version C hero** (owner, 11 Dec: "full website all sections not only hero") | ✅ built, live on the review link, checked · 🟡 not through the review loop | `hero-lab/full-site/` (copy of the live site's code; hero-d's timed cover and 3D logo replaced by the new section `src/sections/hero-c`; hero-d's offer and tower film kept; every other section and the contact page unchanged). Rebuild and pack: `sh hero-lab/tools/stage-final.sh`, then `vercel deploy --prod --yes --scope articlect --cwd hero-lab/deploy/the-aipreneurs-hero-c`. Checked on the live URL 11 Dec (Chrome): home at 4 sizes × 7 hero stops and the contact page, 0 errors, 0 missing files, 0 sideways scroll, 0 text under 14 px, hero audit button on screen and clickable 7 of 7 at all 4 sizes; whole-page walk desktop (34 screens) and phone (32); reduced motion; sheets in `hero-lab/shots/full-site-*-walk.jpg`. Vercel first blocked the upload ("couldn't find a Git account for the commit author": commits carried a machine-local email); fixed by setting this repo's git email (owner's, 11 Dec) and committing. Differences from the live site: no opening cover or 3D logo; hero-d's four service chips and its line "Free call. Free working demo. Then you decide." are gone with it; film button now reads "Book a free audit". **Not through the site's review loop** (critic, fact check, conversion review), not tested on real phones or Safari. The live site and its folder are untouched |
| **Refinement pass (owner's brief, 11 Dec evening)**: animation stability, watermark, black → white → green stage, homepage spacing and type | ✅ built, checked, live · 🟡 not through the review loop | **https://the-aipreneurs-hero-c-v2.vercel.app** (new Vercel project `the-aipreneurs-hero-c-v2`; v1 link left as it was). Root cause of the "parallax runs too fast after a while": the hero loop was started again on every tab return and every fast scroll-out-and-back while the frame from before the pause was still queued, so two, then three loops stepped the clock (measured: 309 → 675 frame callbacks a second after six tab returns on the old build; 304 → 304 on the new). Fix: one start()/stop() pair that cancels the queued frame; the film loop pauses on a hidden tab too. Watermark: stroke 13 % → 8 % of the ink, 31vw → 27vw (phone 34vw), ink-coloured so it works on white. Stage: black for Today; white from the first switch (Next, p ≈ .19 to .27) through Build, Automate and Converse; the Ahead green from p .79 (unchanged ending, logo lock unchanged). All canvas colours, copy, chapter tag, scroll hint, vignette and the site header follow the room. Page: one `--section-y`, `--head-gap`, `--card-pad`; h2 7.5vw → 6.4vw, h1 11vw → 9vw, line-height .9 → .94; pillars, process, cases, FAQ, read-more, galaxy heads and phone cards on those tokens; process ghost numbers 22vw/.08 → 18vw/.06. Checks (Chrome, live URL): desktop and phone whole-page walk (33 screens each), 0 errors, 0 sideways scroll, 0 text under 14 px; hero at 1280 × 620, 320 × 568, 834 × 1112, 1920 × 1080; reduced motion; loop test on the live URL. Recordings `hero-lab/rec/full-desk.mp4`, `full-phone.mp4`; before/after `hero-lab/shots/after/PAIRS-*.jpg`; report `hero-lab/REFINEMENT-2026-12-11.md`. Recoverable: git tag `hero-c-review-1` = the v1 link's code. **12 Dec:** the desktop "Scroll" cursor disc now shows over the hero too (the hero-c section had no `data-cursor` zone; its ink follows the black/white/green room); checked on the live v2 URL, `hero-lab/tools/cursor-check.mjs` |
| **Pass 3 (owner's brief, 12 Dec): brand colours, the green opening, the hero's words, the page after the hero** | ✅ built, checked, live on v2 · 🟡 not through the review loop · 🔴 Rohit | Same link, redeployed. Colours: the glow green (#2bd57e) is out of the hero except a hairline highlight; gates and the mark are the brand gradient (band-3 → band-2, as the contact hero and the blades), the logo's green on black (#05a862, hero-d's), and **white on the green field** (the brand's logo-on-green, as the cover); the hero button is the site's emerald CTA with white type (white with emerald type on the field and the film); halos .05 on black, none on white; the turn to green is shorter (p .79 to .865) so no dark-on-mid-green moment. Opening: hero-d's green cover restored with its own numbers (wordmark, then the three lines at .9/1.5/2.1 s, held to 3.6 s, rises off the top by about 5 s; any input hurries it to about 1 s; none with reduced motion, no script, or a page opened part-way down). Words: Today "Your business is growing. Your workload is growing with it."; Build / Automate / Converse per the brief; Ahead "More sales. Higher profit. Lower costs." (owner's headline, Rohit to confirm as a promise). Page: the sunset story (statement: "You've seen the AI hype…", "we train your team", its Rohit moment and payoff) is off the home page; order is cover → hero → offer → film "Stay three steps ahead." → **Rohit Khatri** → the rest; the founder's phone lid is shorter so the film hands straight to the portrait. Checks (Chrome): loop count steady 304–309/s through scroll-outs, hide/show and 12 tab switches; whole page desk + phone 29 screens each and reduced motion, 0 errors / sideways / text under 14 px; hero at laptop / small / tablet / wide; cover timing measured desk + phone; cursor disc; seam shots. Recordings `hero-lab/rec/full-r2-desk.mp4`, `full-r2-phone.mp4`; colour before/after `hero-lab/shots/after-r2/PAIRS-colour-*.jpg`; report `hero-lab/REFINEMENT-2026-12-12.md`. **Evening, owner:** the green opening cover is off again (page opens on the stage); the Ahead field is the sunset gradient the removed statement section had (aurora ramp, night at the top, glow rising from under the line). Recoverable: tag `hero-c-review-2` = the link before this pass |
| **v4 (owner's brief, 23 Dec evening): headline fix, glossy sweep, logo wake, lighter nav, black Next room** | ✅ built, checked, live on the v3 link · 🟡 not through the review loop · 🔴 Rohit | Same link redeployed. Hero: the title's line masks clipped Clash Display's glyphs during the rise (seen as a glitch); the title now rises as one piece; headline "We put AI to work for growing brands."; the supporting line keeps; the call line "Free 30-minute call for your next step. Opens WhatsApp."; one pass of light over both (background-clip text, 300 % gradient, our ink #5c5a55 with a #c4c4bf band, 2.1 s then 1.9 s .95 s later, once after the entry, again on wake, never with reduced motion). The mark: three meshes; hover or tap switches the chevrons on in turn (.16 s apart, .9 s each, emissive #05a862 peak .42, 11-unit step forward), lean kept. Nav: no tiles, rows in two columns, panel height per group (247 / 227 / 208 px). Version C: opening beat removed (progress maps onto [.07, 1], section 410vh); Today + "Orders, replies and store updates are still manual."; Build "Ecommerce built for higher conversions."; Converse "Better conversations. More opportunities to convert." (headlines only, owner's second look); room paper → night over p .19–.27 → field at .79 (the 11 Dec night treatment of gates, halos .05, mint labels). Checks: headline frames 0.3–4.6 s; wake frames; whole page desk + phone and reduced motion, 0 errors; loop 244–248/s through 12 tab switches; nav check; live link walk + loops after redeploy. Recordings `hero-lab/rec/v4/{gloss-v4,logo-v4,v4,nav-v3}-desk.mp4`, `v4-phone.mp4`, `nav-v3-phone.mp4`; report `hero-lab/REFINEMENT-2026-12-23-v4.md`. Owner's second look, same evening, redeployed: the "Scroll" disc on the hero too, Build / Converse supporting lines dropped, "Meet the founder" (eyebrow, nav, phone sheet), How it works back on black (owner: never asked for white there). Recoverable: tag `hero-c-review-4-base` |
| **v3 (owner's brief, 23 Dec): premium white homepage, logo hero, navigation** | ✅ built, checked, live on a new link · 🟡 not through the review loop · 🔴 Rohit | **https://the-aipreneurs-v3.vercel.app** (new Vercel project `the-aipreneurs-v3`; v2 left as it was). Section 1: white hero, the green mark as a live three.js object (the brand's chevrons from `hero-d/mark.js`, extruded with a bevel, vertex gradient #004a30 → #007049 → #05a862, clear coat, room light, contact shadow; leans toward the pointer, rests on phones; a 190 KB PNG still paints first and stays without WebGL or with reduced motion; no paid generation), "Your next stage of growth, built with AI." (candidate; the brief's "Helping brands unlock their next stage of growth." is one line away), "Better ecommerce. Intelligent automation. AI-powered customer experiences.", "Book a free 30-minute call" + "See services". Nav: glass pill, Services (five pillars) / Our Work (five cases + reel) / Company (team, how it works, FAQ, contact, the School) with one panel that grows out of the pill (tile + rows), hover / click / keyboard, Escape and Tab-out close, scheme follows the room (paper / night); phone sheet with expandable groups. Section 2: Version C on white from the first frame, "We put AI to work for growing brands." kept, beats "Stores built to sell." / "Less manual work. More time to grow." / "Better customer conversations.", Ahead "More sales. Higher profit. Lower costs." + "The outcomes we build toward…". Then the white offer, **the founder without the proof pills**, Five ways, process / FAQ / read-more on paper, reel / cases / galaxy night. Removed: the film and its scroll distance, the newsletter and statistics. Checks (Chrome, **live link**): whole page desk + phone 30 + 29 screens, 0 errors / sideways / text under 14 px; loop count 244–248/s through scroll-outs, hide/show and 12 tab switches; nav states (`tools/nav-check.mjs`); reduced motion desk + phone. Recordings `hero-lab/rec/v3/v3-desk.mp4`, `v3-phone.mp4`, `nav-v3-desk.mp4`, `nav-v3-phone.mp4`; shots `hero-lab/shots/live-v3/`, `qa-v3/logo-closeup.jpg`; report `hero-lab/REFINEMENT-2026-12-23.md`. Recoverable: tag `hero-c-review-3-base` = v2's code |
| Original C kept untouched as the baseline | ✅ | `hero-lab/c/index.html` (sha256 `ceea8dd3…`, same before and after) |
| Rohit's approval of the final review | ⛔ | D3 |
| Wording sign-off inside that approval (three points open, R8 to R10) | ⬜ | with Rohit's approval |
| One build pass into the green site, in its own repo, through its review loop | ⬜ | after Rohit approves |

**Findings**

| # | Finding | Evidence |
|---|---|---|
| 1 | The live hero gives nothing to press for about 7 s (timed cover), on desktop and phone. After that the audience line, a button and the free-call promise are on the first screen | `hero-lab/rec/baseline-*.mp4`; 6.8 s measured on desktop |
| 2 | The live page carries two headlines: "We put AI to work for growing brands." (cover) and "We make brands stand out differently." (hero). Neither hero headline tells Today → Next → Ahead | live site, `hero-d/section.js` |
| 3 | In the reference set, 3 of 14 first screens have a real button in the hero, all three sell to Shopify brands; 0 of 5 pure covers have one; none tells a client before-and-after in the hero | `research/REFERENCES.md` |
| 4 | A, B and C show a booking button in under 1 s at both sizes and pass at 1440 × 900, 1280 × 620, 390 × 844 and 320 × 568, plus reduced motion (no script errors, no sideways scroll, no text under 14 px) | `tools/check.mjs`, `research/cta-time.json` |
| 5 | No paid image or video generation was used or is needed for any of the three | drawn in SVG, CSS and canvas |

**What Rohit and the owner need to settle (review requirements)**

| # | Decision | Options (recommended first) |
|---|---|---|
| R1 | The version | **Owner: C (11 Dec).** Rohit's approval pending |
| R2 | Scroll-driven hero, against "on a clock, never on scroll" | **Owner accepted it for this hero (11 Dec: "I like the … scroll interaction").** The rule stands elsewhere |
| R3 | The headline | **Owner: keep "We put AI to work for growing brands." (11 Dec)** |
| R4 | The button | **Owner: free growth audit (11 Dec).** The final says "Book a free audit" with "Free · 30 min · opens WhatsApp" under it. The live hero button still says "Book a free call": align when the hero is ported |
| R5 | The closing line | Replaced in the final by **"One connected business, built to sell more."**, written from the owner's 11 Dec description of Ahead. "The same team, three steps ahead." and the unsourced "free working demo" are gone. For Rohit to confirm (see R8) |
| R6 | The Today line | Heading kept from the original C: "Today, growth waits on your team's hours." **Owner, 11 Dec: "By hand" is out, "Manual" is in** (tag "Manual", gates read "Store · Manual", line "Orders, replies and store updates are still manual."). Open for Rohit: keep the heading · rewrite as a "we" line |
| R7 | Rohit's credential wording | "Previously Xbox Commerce at Microsoft" (live site, owner note 23 Nov). `clients/the-aipreneurs/source/brand.json` here still says "Senior PM at Microsoft (Xbox)" and needs the same update |
| R8 | "Built to sell more" (final, Ahead heading) | Keep: it names an aim, not a number · soften to "One connected business, ready to grow." (`source/` bans revenue promises) |
| R9 | Converse supporting line | Final adds ", with a human when one is needed" to the owner's line, because the voice rules say to always show the human step. Keep · drop |
| R10 | New first-screen line under the headline | "We build your store, automate the manual work and answer your customers." Keep · cut so the headline stands alone |
| R11 | The boxes on the line | **Owner, 11 Dec: they must read as orders.** Now drawn as parcels (tape and an address label), no words or numbers on them. For Rohit to see; nothing further to decide unless he wants a word on them |

**Blockers and limits**

- Rohit's original desktop and mobile reference images were **not found** on this machine (project folders, handoffs, Downloads, Desktop, Documents, Pictures). The three versions follow the story as the brief describes it. To check against the originals, put them in `clients/the-aipreneurs/intake/`.
- Tested in Chrome only (real sizes emulated). Not yet on real phones, Safari, Firefox or a screen reader.
- In the prototypes the menu links lead nowhere, the block under each hero is a still of the live page's next section, and B's store, price and chat are labelled samples.
- Final review, measured 11 Dec: on a 620 px tall laptop screen the headline steps down to 44 px and the gates to about half size; on a 320 px wide phone the stage headings step down to 20 px. Both stay readable and pass the checks; neither has been judged by Rohit.
- Final review checks (Chrome on this Mac): 4 sizes × 7 scroll stops and reduced motion, 0 page errors, 0 sideways scroll, 0 text under 14 px, audit button in view at every stop; 60 frames a second at phone size, also with the processor slowed four times; scroll down, back and reload half-way all correct.
- WhatsApp route checked: the number in the prototype matches `source/brand.json` and the green site's `client.json`, and the `wa.me` link resolves. No message was sent, so whether anyone answers is untested.
- The final review is still a prototype (plain HTML, CSS and canvas). It is not wired into the green site's build.
- Refinement pass, 11 Dec evening: the white-to-green turn (p .79 to .89) has one short moment where the words are dark on mid green before they flip to white at p ≈ .87; it is a crossfade and lasts a few per cent of the scroll. The tab-switch bug could only be reproduced by firing hide and show with no frame between (how a real hidden tab behaves); headless Chrome never hides a tab, so the real-tab case is reasoned from the code and the simulation, not seen. Still Chrome only, no real phones, no Safari or Firefox, and the full-site copy is still not through the critic, fact check and conversion review.

## 3. Sales packages

| ID | Pri | Item | Status | Work left | Depends on | Owner | Accepted when |
|---|---|---|---|---|---|---|---|
| P0 | P0 | "Does it sell" checklist | ⬜ | One page: the engine's 20-point store check plus GPT's chain (what we saw → what the shopper does → what it may cost). Rohit agrees to judge by it | D6 | Claude drafts → Rohit | Rohit signs the checklist before package 1 is built |
| P1 | P0 | Package 1, the gold standard: Only What's Needed | 🟨 | Re-measure (evidence is from 4 Dec); owner looks at V2 on a phone; narrow the demo to the whey page journey; cut deck v2 to 5 pages; email exists (74 words); record the video | P0, D4 | Claude builds, owner records, Rohit approves | Passes the checklist; three findings with a screenshot each; one phone journey; deck, email and video tell the same story; no invented number; labelled as a concept |
| P2 | P1 | Kritika Khurana Jewels | 🟨 | Re-measure (29 Nov); check the deck blanks noted on 12 Nov (investment, test budget, contact line); 5-page cut; record video | P1 approved, D5 | same | same |
| P3 | P1 | Mishmash Naturals | 🟨 | Deploy a private noindex preview; re-measure (21 Nov); deck, email, video from scratch | P1 approved | same | same |
| P4 | P1 | PureFlow | 🟨 | Deploy a private noindex preview; re-measure; deck, email, video from scratch | P1 approved | same | same |
| P5 | P1 | ExclusiveLane | 🟨 | Re-measure (21 Nov); deck, email, video from scratch | P1 approved | same | same |

## 4. Outreach operations

| ID | Pri | Item | Status | Work left | Depends on | Owner | Accepted when |
|---|---|---|---|---|---|---|---|
| O1 | P0 | A real contact per prospect | ⬜ | Every `to.email` and `to.channel` field is empty today | D8 | Owner | A named decision-maker and one checked channel per prospect |
| O2 | P0 | Send authorisation | ⬜ | Owner approves each package; sending is the owner's own action | P1…P5, O1 | Owner | "Send" recorded here with the date |
| O3 | P1 | Follow-ups | ⬜ | Day 3 and day 7 after each send | O2 | Owner | Follow-up date filled in the table below |
| O4 | P2 | Sprint close | ⬜ | Sends, replies, objections, next actions; swap in a bench brand if one is blocked | all | Claude + owner | This file is current on 17 Dec |

## 5. Prospect pipeline

| # | Prospect | Contact | Evidence (measured) | Demo | Deck | Email | Video | Approved | Sent | Follow-up due | Reply | Next action |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Only What's Needed | Revant Himatsingka · channel ⬜ | ✅ 4 Dec | ✅ live, V2 (home 35/40) | 🟨 v2, 7 Dec | ✅ draft | 🟨 script | ⬜ | — | — | — | Owner looks at V2 on a phone |
| 2 | Kritika Khurana Jewels | Kritika Khurana · channel ⬜ | 🟨 29 Nov | ✅ live | 🟨 v5, blanks | ✅ draft | 🟨 script | ⬜ | ? (D5) | — | — | Owner answers D5 |
| 3 | Mishmash Naturals | ⬜ | 🟨 21 Nov | 🟨 built, not hosted | ⬜ | ⬜ | ⬜ | ⬜ | — | — | — | Waits for package 1 |
| 4 | PureFlow | ⬜ | 🟨 Nov | 🟨 built, not hosted | ⬜ | ⬜ | ⬜ | ⬜ | — | — | — | Waits for package 1 |
| 5 | ExclusiveLane | ⬜ | 🟨 21 Nov | ✅ live | ⬜ | ⬜ | ⬜ | ⬜ | — | — | — | Waits for package 1 |
| bench | Sarkar | unknown (Bhuvan Bam or the iPlix team) | 🟨 29 Nov, sale week | 🟨 live, October prices | 🟨 v1, not for sending | ✅ draft, no recipient | 🟨 script | ⬜ | — | — | — | Only if a contact is found |
| bench | Recode Studios | ⬜ | 🟨 Nov | 🟨 built, not hosted | ⬜ | ⬜ | ⬜ | ⬜ | — | — | — | — |
| bench | bnbme | ⬜ | ⬜ no pitch audit | ✅ live | ⬜ | ⬜ | ⬜ | ⬜ | — | — | — | — |

Send log of record per brand: the `log` block in that brand's `outreach.json` (`sent`, `channel`, `reply`, `meeting`). This table mirrors it.

## 6. Proposed days

| Day | Agency site | Packages | Owner / Rohit |
|---|---|---|---|
| Thu 10 | Plan approved; A2 commit | — | Answer D1–D8 |
| Fri 11 | A4 hero pass, A5 claims, A3 wired | P0 checklist; package 1 assembled | Rohit: checklist, then site + package 1 |
| Sat 12 | Fixes; A6, A7; go live if A8 | Package 1 fixes | Owner records video 1; contact 1; send 1 |
| Sun 13 | — | Package 2 (KK) | Review, record, send |
| Mon 14 | — | Package 3 (Mishmash) | Review, record, send |
| Tue 15 | — | Package 4 (PureFlow) | Review, record, send; follow-up 1 |
| Wed 16 | — | Package 5 (ExclusiveLane) | Review, record, send; follow-up 2 |
| Thu 17 | Close-out | Pipeline review; bench swaps | Follow-ups; next actions |

If the week runs short: three approved sends beat five unapproved ones.
