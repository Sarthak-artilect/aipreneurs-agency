# Session Handoff — The AiPreneurs Revamp
> Last updated: 2026-11-23 (page-audit pass added after the 13:55 /handoff) · Handed off by /handoff
> Resume with: `/syncup` in this directory (or `/revamp the-aipreneurs` from Revamp-Engine)

## What this work is about
The AiPreneurs agency site (one landing page and a contact page), rebuilt with the Revamp Engine for Rohit Khatri, the founder. Sarthak directs the work.

- **Two versions exist:** orange ("Ember", `clients/the-aipreneurs/`) and green (School palette, `clients/the-aipreneurs-green/`).
- **Since 2026-11-21 Sarthak builds on GREEN only** ("now I am building the green one"). Orange is frozen at its 2026-11-15 state.
- **Latest effort (2026-11-23):** make the page follow the storytelling of Rohit's own site (`../rohitkhatri-revamp`) and build trust on Rohit and the team, kept short.

## State right now

### Done this session (2026-11-14 to 2026-11-23), newest first
- **Rohit trust pass (2026-11-23, green only, live).** Proposal page: https://claude.ai/artifact/XFk6ANzRZKq8pCf3k7Xk7F. Sarthak's picks: 1B, 2A, 3B, 4A.
  - **1B Microsoft is past work.** "Senior PM at Microsoft" is gone from green. Wording: "previously Xbox Commerce at Microsoft" (Today line, FAQ, `lib/brand.js`). The Microsoft logo is removed from the Today story.
  - **Today line.** Rohit's round photo stands where the logo was, with "Led by Rohit Khatri, previously Xbox Commerce at Microsoft, with a team from a ₹200 Cr+ D2C brand." and a "Meet the team ↓" link to `#team`.
  - **2A Order.** The team block comes right after the Today story, before the services.
  - **4A "Who you work with" block.**
    - "Founder, The AiPreneurs" and the quote "I was building long before AI showed up."
    - Path chips: Startups, one exit → Product leadership, Upscalio → Xbox Commerce, Microsoft → The AiPreneurs.
    - Three beliefs from his site, each paired with a promise the page already makes: free working demo, no ROAS or revenue promises, we train your team.
    - LinkedIn and Instagram links. The reveal animation is unchanged.
  - **3B Team by role, no names.** "With a team from a ₹200 Cr+ D2C brand" plus four chips. The chips are the page's own service groups, not real job titles.
  - **FAQ.** "Why should we trust you?" rewritten with the same facts.
- **Header pass (2026-11-21, green only, live).**
  - The hero's own docked band is removed (ticker lines, logo twice, "Book a free call").
  - The site header (logo · Services · Process · Work · Team · FAQ · Contact · Book a free audit) is the only header, on every page.
  - It never hides. Past the top it gets a 94 % glass backing in the colour of the surface under it.
  - It is hidden only while the landing cover plays, then fades in.
  - Phone service cards and the work plates were moved clear of the header.
- **Landing pass (2026-11-15, both versions, live).**
  - The cover shows only the logo and the three lines ("We put AI / to work for / growing brands.").
  - One logo all the way: the word fades, the logo's mark shrinks to the middle, grows into the 3D logo, which glides aside while its shell closes.
  - Hold or click to blast auto-scrolls to the offer ("A free 30-minute call…"), not to the film.
- **Green version built (2026-11-15).** A copy of the orange preview, recoloured to the School palette.
- **Responsive audit (2026-11-14, orange).** 17 phone and laptop sizes. One fix: the near-white screen after the film.
- **Hero D (2026-11-14).** Ported into `preview/src/sections/hero-d/` and deployed. History of the hero passes is in `.claude/handoffs/HANDOFF-2026-11-14-2100.md`.

### Page-audit pass (2026-11-23, later the same day, green only, live)
Sarthak walked the whole page and gave feedback point by point. All of it is built and deployed.
- **Hero logo: only the shine changed.** A first try made the whole logo brushed silver and flattened its pose. Sarthak corrected it the same day: the logo was fine as it was; he only wanted the shine that passes over its corners to be silver, not green.
  - Now: the dark shell, the pose, the swing and the bloom at rest are exactly as before (same values as the orange `scene.js`).
  - The three travelling lights and the lit strips at the shell's ends are silver.
  - Still off, from his other points: the green glow plane behind the logo, the glow on the flying mark, and the green flash, ring and sparks on a blast (now silver-white). Bloom drops while the green logo inside is showing, so no green haze spreads behind it.
- **Third note the same day (shine and shape).**
  - The silver shine was "too much": the three travelling lights are now about a twentieth of their old strength (`0.06 / 0.045 / 0.035`), rest bloom is 0.08, and the lit end strips rest dimmer. It reads as a small soft glint.
  - "The shape of the logo remains the same, not congested, not wide": the slow swing (up to 17 degrees each way) is what squeezed and widened the mark. It now holds the swing's old middle angle and moves under 1 degree. The pointer leans it a hair only.
- **Rohit moment, third note.** Label "Who you work with" above the photo; "Rohit Khatri"; "The person behind The AiPreneurs."; three pills: Previously Microsoft Xbox, 2+ startups, 1 exit; "With our team, already working with a ₹200 Cr+ D2C brand."; Meet the team. The team block's own eyebrow is now "Meet the team". He said the team block ("Meet the team, Rohit Khatri") looks good.
- **Hero words.**
  - The sentence under "We make brands stand out differently." is removed.
  - The foot of the hero lists four services: Shopify development, Conversion-focused UI/UX, Ecommerce branding, Performance optimization (a 2 x 2 of small cards on phones).
  - The "Hold to blast" line of text is gone on desktop (the cursor disc still says it over the logo). Phones keep "Tap the logo", because a phone has no hover.
- **Offer ("A free 30-minute call").** Centred, one column: a pill label "Free AI growth audit", the sentence, and "We go through your store, ads and workflows with you."
- **Film.** Re-made from the 1080p master: desktop `hero-1440.mp4` (2560 wide, light sharpen, 9 Mbps, 7.7 MB), phones `hero-1080-sharp.mp4` (1080p, 3.6 Mbps). The old files were 3.2 and 1.3 Mbps. A paid AI upscale to 4K was not run (cost not quoted yet; Magnific balance 18,770 credits).
- **Today story.** New words (see `lib/content.js` `statement`), the "Today" tag under the header removed, Rohit's photo bigger, the Rohit line now "Rohit Khatri, previously Microsoft Xbox. With a development and automation team already working with a ₹200 Cr+ D2C brand."
- **Payoff.** "Make your team AiPreneurs." with a School line under it ("Our School teaches them AI. Our agency builds it for them." + link to theaipreneurs.school). The School line is a draft for his OK.
- **Who you work with.**
  - Role line: "Founder, The AiPreneurs · 12+ years in technology".
  - The belief lines and role chips are removed (he said they did not go with the flow).
  - Three proofs in large type instead: "82K+" Instagram followers (82.5K on the day), "Weekly" FindMeAI newsletter, "₹200 Cr+" D2C brand the team already works with.
- **Closing call.** "Bring your brand. Leave with a plan." The galaxy film is silver (the orange original with its colour taken out).
- **Form above the footer.** The three-question audit form (`sections/three-to-send`) is now on the home page too, last before the footer. The read-more block moved up in front of the closing call.
- **Reading and fit fixes (his second note the same day).**
  - The Rohit moment in the Today story is now one spaced block: photo, name (display face), "Previously Microsoft Xbox", the team line in the text face at 17 to 22 px with 1.5 leading, then the button. It was one two-line sentence in 40 px display type, about 62 characters a line.
  - "Who you work with" fits one laptop screen: the portrait, the name and the quote size from the window's height as well as its width, and the three proofs are black and smaller. Measured before: 736 px of block in 718 px of room on a 1440 x 790 window (the proofs were cut). After: 578 px. It also fits 1280x620, 1470x840, 1536x730 and 1920x960.
- **Checks.** Gate PASS on home. Looked at by eye on 1440x900, 1280x620, 390x844 and 320x568: no sideways scroll, no text under 14 px, no page errors.
- **Known limits.**
  - findmeai.io did not resolve on 2026-11-23, so the newsletter has no link; "weekly" needs his confirmation.
  - The bottom-right chapter pill still says "Today" in that section, and the "Next" and "Ahead" tags are still on the services and work sections. He asked only for the top "Today" to go.
  - `statement` centring no longer uses the CSS `translate` property on elements GSAP animates (GSAP bakes it into pixels).

### In progress / half-done
- Nothing is half-built. Both live sites match their builds.
- **Nothing is committed.** The whole green folder is untracked, so the green work exists only on this disk and in the deployed build.

### Not started yet
- Link from the team block to rohitkhatri.ai (his site is not live).
- The Agency card on Rohit's site: add this site's link and the same one-line description.
- Menu order: it reads Services, Process, Work, Team, though Team now comes first on the page.
- The hero test page (`clients/the-aipreneurs/design/hero-tests/d-trio.html`) does not have the landing, header or trust passes. The preview apps are ahead of it.
- Orange has none of the 2026-11-21 and 2026-11-23 changes.

## Key decisions made (and why)
- **Green is the working version.** Sarthak said so on 2026-11-21. New changes go to green only unless he says otherwise.
- **Microsoft is past work.** Rohit's own brief (`../rohitkhatri-revamp/clients/rohitkhatri/source/founder-context.md`, 2026-11-14) says "Microsoft is part of his professional history, not his current employment." Sarthak chose the wording "Previously Xbox Commerce at Microsoft".
- **People before services.** A new agency with no named clients has only its team as proof, and the FAQ itself answers "why trust you?" with "judge the team".
- **Beliefs tied to existing promises.** The agency already works the way Rohit thinks (free demo, no promised numbers, team training). Pairing them needed no new claims.
- **Kept short.** Sarthak: "we don't need to take it too much lengthy". One block and one row carry the story.
- **What stays on Rohit's site only:** Vrindavan, Gurgaon, The Dharma Code, the illustrated avatar, music, first-person voice across the page. His brief asks that the spiritual side never reads like a credential.
- **"12+ years" is not used.** His brief marks it unverified.
- **One header only.** Sarthak rejected the hero's ticker band and wanted the site menu bar everywhere, always on screen.
- **Landing screen is logo + three lines only.** He asked for nothing else on the first screen.
- **Standing rules:**
  - Replies are visual and short, with option choices.
  - Questions are not instructions.
  - Never spend media credits without pitching the cost first.
  - Never invent facts. Green Soul stays anonymous ("a ₹200 Cr+ D2C brand").
  - Mobile motion parity in the same pass. No text under 14 px.
  - Commit or push only on his word.

## Files touched
All paths are under `clients/the-aipreneurs-green/preview/src/` unless noted.

- **Trust pass (2026-11-23)**
  - `lib/content.js`: `statement.beats[3]` and `statement.meet`; the `founder` object (role, say, path, now, beliefs, team, roles, linkedin); the FAQ trust answer.
  - `lib/brand.js`: `founder.line`.
  - `pages/home.js`: section order (founder after statement).
  - `sections/statement/section.js` and `section.css`: photo in place of the Microsoft logo, "Meet the team" link, short-phone rule.
  - `sections/founder/section.js` and `section.css`: the "Who you work with" markup and styles.
  - `sections/pillars/section.css`: no black lid when it follows the team block.
  - `clients/the-aipreneurs/source/missing.md`: rows P15 to P17 (the source folder is shared by both versions through a symlink).
- **Header pass (2026-11-21)**
  - `sections/hero-d/run.js`, `section.js`, `section.css`: band and ticker removed; cover rises off the top; header scheme set from the loop.
  - `sections/header/section.js` and `section.css`: always on screen, glass backing.
  - `sections/pillars/section.css`, `sections/cases/section.css`, `sections/cases/section.js`: sticky parts clear of the header.
- **Landing pass (2026-11-15, both versions)**
  - `sections/hero-d/run.js`, `section.js`, `section.css` in both `clients/the-aipreneurs/` and `clients/the-aipreneurs-green/`: `hd-fly`, `flyFrame()`, `offerTop`.
- **Earlier (2026-11-14 to 15)**
  - `clients/the-aipreneurs/preview/src/sections/hero-d/` (new), `statement/`, `pages/home.js`, `lib/cursor.js`, `index.html`, `package.json` (`three@0.186.1`).
  - `clients/the-aipreneurs/audit/tools/responsive-site.mjs` (new) and `audit/report/RESPONSIVE-AUDIT.md`.
- **Outside this repo**
  - Memory: `aipreneurs-agency-revamp.md` and its line in `MEMORY.md`.

## Environment / setup notes
- **Git:**
  - Branch `main`; last commit `d6a0945 Owner review round: three-step hero, sunset story, line art, new film, work panels`; 1 commit ahead of origin.
  - 23 modified files and 14 untracked paths, including all of `clients/the-aipreneurs-green/`.
  - **Nothing committed or pushed.** Only on Sarthak's word, with the gh account Sarthak-artilect (never AIPRENEURS07).
- **Build:** `npm run build -- the-aipreneurs-green` (or `the-aipreneurs` for orange).
- **Deploy:**
  1. Copy `clients/<slug>/preview/dist/.` into an empty scratch folder.
  2. Run `vercel link --yes --scope articlect --project <the-aipreneurs-green | the-aipreneurs-preview>`.
  3. Add a `.vercelignore` with `.env*`, `.vercel` and `.gitignore`. The link writes a token file; never commit it or paste it anywhere.
  4. Run `vercel deploy --prod --yes --scope articlect`.
- **Live:**
  - Green (current): https://the-aipreneurs-green.vercel.app
  - Orange (frozen 2026-11-15): https://the-aipreneurs-preview.vercel.app
- **Gate:** `node engine/tools/motion-parity.js the-aipreneurs-green home` from this folder. Rebuild afterwards, because the gate rewrites `dist`.
- **Local preview:** `cd clients/the-aipreneurs/design/hero-tests && node tools/serve.mjs <path to dist> <port>`. Port 4431 is used by another project on this Mac; pick another.
- **Screenshots on desktop:** the site uses Lenis, so `scrollTo` does not move the page. Scroll with mouse-wheel events, or use a reduced-motion context for still layouts.
- **Responsive audit:** `node clients/the-aipreneurs/audit/tools/responsive-site.mjs <url> <outDir> <sizes>`. A full 17-size run takes over 10 minutes.
- **Playwright on Node 26:** installs hang while unpacking. Unzip by hand, add `INSTALLATION_COMPLETE`, and set `PLAYWRIGHT_SKIP_BROWSER_GC=1`.
- **Rohit's site:** `../rohitkhatri-revamp`, story in `clients/rohitkhatri/preview-v2/index.html`, facts in `clients/rohitkhatri/source/`.

## Next steps (ordered)
1. Get Sarthak's verdict on the green link after the trust pass.
2. Swap the four team chips for real roles once Sarthak sends them.
3. Collect Rohit's confirmations (list below) and correct the copy if any differ.
4. Reorder the menu to Team first, if Sarthak wants it.
5. Commit and push on Sarthak's word. The green folder has never been committed.
6. Later: link to rohitkhatri.ai when it is live; update the Agency card on his site; port the green passes to orange only if asked.

## Open questions / blockers
- **Rohit to confirm** (logged in `clients/the-aipreneurs/source/missing.md` P15 to P17):
  - Microsoft is past. The School site still says current, and his Instagram bio did when last checked on 2026-11-14.
  - "One exit".
  - His titles at Upscalio and at the agency ("Founder").
  - His OK for the quote and the three belief lines under his name. They were written for his site and he has not approved them.
  - The cut-out photo, still waiting for his approval.
- **Sarthak:**
  - Real team roles.
  - Menu order.
  - "Book a free call" in the hero vs "Book a free audit" elsewhere.
  - The SEO title and description still carry the old hero line.
  - Commit and push.
- **Owner still owes:** calendar link, domain access, GSTIN, privacy page wording.
