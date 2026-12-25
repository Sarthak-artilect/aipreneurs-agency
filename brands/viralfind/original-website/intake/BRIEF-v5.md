# Viralfind: brief

> Status: draft, 2026-11-29. For a **new site** this file is the fact source: nothing is crawled, so nothing is known unless it is written here or dropped into `clients/viralfind/intake/`.
> Rows marked ★ block the build until they are `have` or carry a recorded decision ("none yet" and "not decided" are answers). Everything else may ship as a visible `[needs client input]` placeholder. Answer in the owner's own words, about what has already happened, not what might. **If more than three ★ rows are still open, nothing is designed: the open questions go back to the owner.** The questions and how the product manager uses them: `library/pm/NEW-SITE.md` §1.

**Have?** legend: `have` (answer or file below) · `assumed` (the PM's guess, marked as an assumption on the plan) · `placeholder` (ships as a visible gap) · `later` (owner sends it before go-live) · `need` (not asked yet)

## A. The idea and the offer

| # | ★ | Need | Why it matters | Have? | Answer / file |
|---|---|---|---|---|---|
| A1 | ★ | What it is, in one line (app, software, product, service) | page types, playbook | have | Content intelligence platform for short-form creators; initial commercial focus Instagram Reels (V11/V10.6 drafts, confirmed 2026-11-30). Not a video generator |
| A2 | ★ | Who it is for (situation, not a demographic) | first screen, proof | have | Creators, personal brands and content strategists making short-form video (intake/viralfind_landing_page_v2.html, proofline) |
| A3 | ★ | The job it does: what the person is trying to get done, in their words | headline, section order | have | "Less scrolling. More creating." Replace endless scrolling, scattered bookmarks and guessing with a repeatable research workflow: discover, understand, adapt (intake/viralfind_landing_page_v2.html) |
| A4 | ★ | What they use today instead (a competitor, a spreadsheet, doing nothing) | positioning, comparison | have | Endless scrolling, scattered bookmarks, guessing what works (intake/viralfind_landing_page_v2.html). Named competitor: Sandcastles (owner, 2026-11-26) |
| A4b | ★ | What it has that the alternative does not, and what that lets the customer do | the one difference in the first screen | have | Views are judged against the creator's own usual views, then the video is broken into hook, structure and how to adapt it. "Creative intelligence, not imitation": observations and hypotheses are kept apart (intake/viralfind_landing_page_v2.html) |
| A5 | ★ | The one action the site exists for: buy, pre-order, sign up, join the waitlist, book a demo, enquire, download. Where does the button lead? | every page's job, the gate numbers | have | "Get started" (primary), "Try the demo" (secondary, on this page). Sign-up is not built, so the button opens an email step that is clearly labelled as not connected (intake/viralfind_landing_page_v2.html, dialog) |
| A6 | ★ | The offer and the price (or "free", "from", "on request"), and what is included | pricing, button wording | have | Monthly, before applicable taxes, never shown with tax: Creator ₹999 / $19 (25 credits, 15 monitored creators, 1 brand, 1 user); Growth ₹1,999 / $39 (60 credits, 50 creators, 3 brands, 1 user, flagship); Studio future ₹4,999 / $99 (160 credits, 150 creators, 5 brands, 5 users, available: false). source/plans.json, from the V10.6 launchConfig and V11 plans; owner confirmed 2026-11-30. Replaces intake/pricing.png (30/80/200) |
| A7 | | What happens after the action (who replies, how fast, what they get) | success state, trust | placeholder | Not decided. The sign-up step says it is not connected |
| A8 | | What is built today and what is not yet (be exact) | what the site may show and promise | have | Nothing live. Planned and shown as previews: MCP integration with ChatGPT and Claude, creator monitoring, Creator Playbook lessons (source/launch.json) |
## B. Proof that exists today

| # | ★ | Need | Why it matters | Have? | Answer / file |
|---|---|---|---|---|---|
| B1 | ★ | Any real users, customers, pilots or pre-orders (numbers that are true and checkable), or "none yet" | proof ladder, the cold start | have | None yet |
| B2 | | Who is behind it: founder name, face, relevant background (verifiable) | founder proof for an unknown product | have | Rohit Khatri, Founder & Creator, @rohitkhatri.ai (V11 draft, confirmed 2026-11-30). Background lines: [needs client input]. Images: intake/founder-2026-11-30/ |
| B3 | | The product shown working: screenshots, a screen recording, a demo link, product photos | the first screen | have | The interactive sample explorer on the page: 6 niches, 18 sample videos (intake/viralfind_landing_page_v2.html, dataset) |
| B4 | | Testimonials, reviews, press, certifications (with evidence files) | proof near the action | have | None yet |
| B5 | | Guarantees, refunds, trial terms, cancellation, delivery or support promises you really offer | risk reversal under the button | placeholder | Trial, refund and cancellation terms are not finalised. None is claimed |
## C. Traffic and audience

| # | ★ | Need | Why it matters | Have? | Answer / file |
|---|---|---|---|---|---|
| C1 | ★ | Where visitors will come from first (Instagram, ads, search, a community, referrals, WhatsApp) and on which device | where a click lands, what it must meet | assumed | Phones first, from Instagram and other short-form platforms |
| C2 | | The top three doubts a visitor has before acting | objections → answers on the page | have | Will it guarantee virality (no)? Do I have to connect my account (no)? Is it a video generator (no)? (intake/viralfind_landing_page_v2.html, FAQ) |
| C3 | | Three real sentences from the audience (DMs, calls, posts), verbatim with source | copy, headline | later |  |
## D. Reference sites (learn the structure, never copy)

| URL | What it is (competitor, the alternative, a site you admire) | What you like or dislike about it |
|---|---|---|
| https://sandcastles.ai/ | competitor / reference | |

## E. Brand

| # | ★ | Need | Why it matters | Have? | Answer / file |
|---|---|---|---|---|---|
| E1 | ★ | Name and logo files (SVG or PNG on transparent), or the decision: a typographic wordmark for now | header, favicon | have | New identity 2026-11-30: "Outlier" spark symbol in a tilted box + Inter Display wordmark, intake/brand-2026-11-30/ (SVG light/dark/mono, app icon, PNG sizes). README: no trademark clearance done |
| E2 | | Colours and fonts, or "none, propose" | tokens | have | Electric Cobalt #315EEA, Cool Charcoal #10151D, White (brand README). Marigold stays as the "beat the usual" colour (ours). Owner 2026-11-30: the look must be futuristic (motionsites, v0 references), not basic |
| E3 | | Tone, pick 3: warm · direct · playful · premium · technical · calm · bold · witty · caring | type and copy | assumed | direct · bold · technical |
| E4 | | Lines you would say, and lines you would never say | voice | have | Never: a promise of virality, or copying another creator. (intake/viralfind_landing_page_v2.html) |
## F. Pages and constraints

| # | ★ | Need | Why it matters | Have? | Answer / file |
|---|---|---|---|---|---|
| F1 | ★ | Pages needed now, and pages for later (the PM proposes this from `library/pm/NEW-SITE.md`; the owner confirms) | `client.json` | have | One landing page with pricing on it (owner, 2026-11-29: "create the landing page"). Later: privacy, terms, sign-up |
| F2 | ★ | Contact paths, exact: email, WhatsApp number, phone, address | contact, footer, buttons | placeholder | Not given |
| F3 | | Where the final site will live (Vercel static, Shopify, Webflow, Next) and the tools behind the action (payments, forms, booking, app stores) | implementation notes | later |  |
| F4 | | Legal: company name for the footer; privacy and terms text, or "provisional for now" | legal pages | placeholder | Company name, privacy and terms not given |
| F5 | | Deadline | handoff | later |  |
## Decisions recorded

| Date | Row | Decision | By |
|---|---|---|---|
| 2026-12-01 | v5 | Sarthak's pick (B): correct v4 into Rohit's V13.5.1 look first (the six points), deploy it, then run a full /revamp on the corrected version. Built as v5 the same day: design/DESIGN-DIRECTION.md → v5. V13.5.1 itself goes live as Rohit's version 1 | Sarthak |
| 2026-12-01 | v4 review | Rohit rejected v4 outright; asked, he named aesthetics, navigation bar, scroll, messaging, components, typography. His fallback is his own draft V13.5.1, ready to go live. Measured gap and plan: design/OWNER-REVIEW-2026-12-01.md. Sarthak: the PM-era output does not look futuristic; two versions from here: V13.5.1 live first, then a full /revamp (not PM-only) of the corrected version | Rohit (verdict), Sarthak (plan) |
| 2026-11-30 | all | "Merge": the new facts, logo, founder and MCP go into V1; the structure, chart hero and gates stay. All facts in the 2026-11-30 drafts and logo pack are confirmed | Sarthak |
| 2026-11-30 | look | The PM-era output looks "basic minimal"; he wants the PM lens AND a futuristic UX like the motionsites / v0 references | Sarthak |
| 2026-11-30 | A6 | Prices and allowances from the drafts' own config (25/60 credits, USD added, Studio future) replace pricing.png | Sarthak |
| 2026-11-30 | look | Light chart hero stays (the signature needs the paper); the MCP and Playbook sections become dark charcoal stages as in his V10.6. Lead's call, reversible | lead |
| 2026-11-30 | rights | No captured third-party Reels (the drafts use @rourke and @kallaway, the Sandcastles founder). Rendered covers stay; Rohit's own covers may be used as founder material | lead |
| 2026-11-30 | demo data | Owner asked why his captured covers were not used and chose real Reel covers from top creators per niche ("use the grab skill"). The 18 demo videos are now public Instagram Reels captured on 30 Nov 2026: cover, play count, and the creator's usual views (median of their recent non-pinned Reels), read from each creator's public Reels tab; provenance in source/captured.json. Hook, structure and adapt lines are our observations from the transcript and frames. The rendered covers are kept in design/covers-rendered/. For the private review only: before launch the owner needs the creators' permission or a swap, and the page must keep crediting each handle | Sarthak (choice), lead (method) |
| 2026-11-30 (night) | look v3 | Owner's verdict on 2.1: "looks like a wireframe", the 2.5× cover was a sliver, "usual views" and the messaging unclear. Agreed approach: the page shows the product, not a chart. His picks: hero = app window and phone side by side; headline stays "Go viral. Grow faster."; tone = his V10.6 / V11 drafts (Inter, white + cobalt, navy bands); light hero. Built as design direction v3 (design/DESIGN-DIRECTION.md; v2 kept as DESIGN-DIRECTION-v2.md). Sell plan unchanged. "Usual views" is replaced by "normally" and one definition of outlier inside the product | Sarthak (verdict, picks), lead (direction) |
| 2026-11-30 (night, 2) | v4 section feedback | Owner's section-by-section review of v3, all applied: (1) hero on phones not spacious or interactive: proposed and built one phone-app frame with the screens as a tab row (his pick pending); (2) every sidebar item works: Explore, Inspiration (top picks per niche, Watch), Watchlist (recent Reels vs normal), Swipe Files (hooks, formats, ideas), Reel Intelligence (paste a link: who, views vs normal, engagement, hook/story/CTA scores, why it works, structure, transcript, hook options, recreate options), Creator Intelligence (strategy, what works, what does not, formats), Plan your week (a content week from the niche's outliers); (3) "captured 30 Nov 2026" removed everywhere: private review version for him and Rohit, not published; (4) famous creators' real faces; (5) why outliers explains views vs outlier vs engagement with real likes and comments; (6) new section "Everything you need to create winning short-form videos" with his eight features; (7) workflow = four steps like the competitor, no strike-throughs; (8) MCP shows the ChatGPT and Claude marks (from his V11 draft) and a typed conversation; (9) "Find the top 1% Reels" replaces the pattern section; the three doubts moved to the FAQ; (10) Rohit's portrait and background from his own site (rohitkhatri.ai source); (11) Monthly / Yearly switch, yearly = 10 × monthly (two months free); (12) footer facts as bullet pointers. Engagement = (likes + comments) ÷ views from yt-dlp counts (source/samples.json). Creative observations (hook options, scores, strategy lines, content weeks) are ours (source/insights.json), marked as hypotheses | Sarthak (feedback), lead (build) |
| 2026-11-29 | A6 | Prices come from the supplied image; GST is not shown anywhere | Sarthak |
| 2026-11-29 | F1 | Build the landing page now from the supplied V2 file | Sarthak |
| 2026-11-26 | gate | "Come back with version 1": the plan and direction are reviewed together with the built page | Sarthak |
| 2026-11-26 | E2 | The palette is ours to set from category research | Sarthak |

## Assumptions the plan rests on

- C1: visitors come mostly on phones from short-form platforms.
- E3: the tone is direct, bold and technical.
- "adaptive" after the monitored-creator counts and what one intelligence credit buys were not explained in the 11-29 intake. Since the 2026-11-30 drafts (confirmed): the FAQ uses his own wording for both ("adaptive rather than guaranteed at a fixed refresh interval", "an allowance for intelligence operations; exact consumption rules will be confirmed"), the "Flagship plan" badge, the "What is Viralfind?" answer and the three doubt lines (no guarantee of virality, no social account needed, not a video generator) are his lines from V2 / V10.6 / V11. The page still does not state what one credit buys.
- "Proposed first paid release" under Creator and Growth is read as an internal note and is not shown.
