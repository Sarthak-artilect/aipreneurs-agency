# heynesh.com home: teardown for the sarthak-dhama plan

Written 2026-11-29 by the product manager's brief. Method per `library/pm/NEW-SITE.md` §3.4. Nothing was re-crawled. Everything below is read from `clients/sarthak-dhama/reference/heynesh/` (called `ref/` in this file) and from `BRIEF.md`.

Labels: **C** = crawler (served HTML or capture JSON) · **M** = model judgement · **P** = probe or filmstrip measurement (390 × 844) · **est** = read off the phone filmstrip, accurate to about ±100 px, because frames are 287 px apart.

> This is a record of the reference, not copy. No reference sentence is used as copy for this site. Quoted strings sit in the record only so the plan can see what the reference does.

## 1. Teardown record (NEW-SITE §3.4), page `home`

| Field | Value | By · source file |
|---|---|---|
| url · page_type · checked_on | https://heynesh.com/ · home (one-page portfolio, a landing) · 2026-11-29 12:36 UTC | C · `ref/content/home.md` header, `ref/capture/report.json` |
| h1 | "Webflow, Applied Differently." at y 491, 135 px tall (phone) | C+P · `ref/cro-probe/heynesh-home.json`, `ref/sell-probe/heynesh-home.json` (`metrics.firstScreen.h1`) |
| subhead | A one-sentence promise about working with a team, under the h1. A line above it names the person as "The Webflow Expert" | C · `ref/capture/text-visible.txt` |
| primary_cta | "Book a Call" → an external booking page (cal.com, 3 links in the HTML, `target=_blank`). One pill in the header on every phone frame, one on the Custom Project card | C · `ref/capture/page.html.txt` (`.mobile-menu-wrap > a.nav-button-mobile`) |
| secondary_cta | None as a hero button. A "Let's Talk" chip in the CTA band; a `mailto:` link inside the last FAQ answer | C · `page.html.txt`, `text-visible.txt` |
| first_screen_media | A full-bleed portrait photo with a giant wordmark behind it; header pill; a menu icon | P · `ref/capture/sheet-phone.jpg` tile 0 |
| nav_items | 7: home, about me, projects, what you get, services, clients, faq (anchors on the same page) | C · `text-visible.txt` |
| section_order | hero (identity + promise) → about / journey timeline (story) → selected work (proof) → what you get (scope) → services with prices (offer) → CTA band (invitation) → testimonials (social proof) → FAQ (objections) → footer wordmark | C+M · `capture/report.json` `desktop.sections`, `content/home.md` |
| proof_types_in_order | stat chip ("80+ Projects") → story timeline (7 dated cards) → 9 named client rows with tags → 8 named testimonials with role and company → no logo strip, no press | M · `content/home.md` |
| pricing | 3 cards: a monthly retainer with a 3-month minimum; a fixed-price starter build; a custom project with no price ("Book a Call"). No free tier, no trial. Lowest visible price is on screen about 7.4 | C+P · `content/home.md`; price y 5,770 in `cro-probe` (earlier layout) = about 6,200 in the final layout (filmstrip) |
| risk_reversal | Short post-launch support on the custom tier; unused retainer hours roll over; an NDA offered in the FAQ. No refund, no guarantee | M · `content/home.md` |
| faq_questions (8, reference record) | Why Webflow instead of custom code? · Already have a Webflow site that needs work? · What's the process from start to launch? · Do you work under NDA? · Do you handle design, or only development? · What does ongoing support look like? · How do you handle revisions and feedback? · Not sure which plan fits your project? | C · `text-visible.txt` |
| form_fields | 0. No form. The call is an off-site booking link; the email is a `mailto:` | C · `page.html.txt` |
| contact_channels | Booking link (header pill, custom card) · email with a "copy to clipboard" button, which lives in the menu overlay (not in the footer) · a `mailto:` in the last FAQ answer · social icons in the menu | C · `text-visible.txt`, `page.html.txt` |
| claims_without_proof | A projects stat ("80+") with no list behind it; a years-of-experience stat whose number was not captured; testimonials with names but no link to a source (some link to the company site) | M |
| review_objections · customer_words | Not collected: a personal portfolio with no public review page. Not guessed | M (unverified, not researched) |
| gaps | No case-study depth on the page (rows link out); price tiers vary in unit (hours vs fixed); 16 slider-dot tap targets under 44 px; the footer is only a wordmark; the booking link leaves the page in a new tab | C+M · `cro-probe` check 16 |
| first_cta_px | About 16–40 px: the header pill, fixed, on every filmstrip frame. Both probes counted none (section 4) | P · `sheet-phone.jpg`, `capture/frames-phone/s000.jpg` |
| first_proof_px | About 700 (the "80+ Projects" chip, bottom of the first screen) | est · `sheet-phone.jpg` tile 0 |
| first_price_px | About 6,200 = 7.4 screens down (5,770 on the `cro-probe` layout) | P+est |
| page_length_screens | **12.9** (10,849 px ÷ 844). `cro-probe` says 12.3 (10,402 px) because it measured before a section grew by 428 px at filmstrip frame 9; the filmstrip and `sell-probe` are the later, true length | P · `capture/report.json` `phone.scrollH`, `sell-probe/heynesh-home.json` `metrics.lengthScreens`, `cro-probe` `phone.pageHeight` |
| do_not_copy | Section 6 below | M |

Other measured facts: pinned scroll **0 screens** (`sell-probe` check "scroll pinned"; the only sticky block on the phone is a 883 px block inside a 935 px hero, so 52 px of hold) · the first headline is visible in the 1 s filmstrip tile · weight on desktop capture: 495 KB script, 655 KB images, 67 MB of video (`capture/report.json` `weight`) · 16 tap targets under 44 px (`cro-probe`).

## 2. Section table (phone, 390 × 844)

Starts are taken from the filmstrip frames (heading and background changes), checked against `report.json` scroll-trigger positions. Hero start 0 and about start 935 are firm (hero parent 935 px, about trigger starts at its top 90 % line = 175 px). The others are **est**. Heights tile the page exactly to 10,849 px (`report.json` `phone.scrollH`).

| # | Section | Phone start px | Height px | Screens | Job | What a thumb meets | Works on native scroll? | This brand's equivalent (BRIEF D1) |
|---|---|---|---|---|---|---|---|---|
| 1 | Hero | 0 | 935 | 1.11 | say who and what, offer the action | Fixed header with a "Book a Call" pill and a menu icon, always on screen (**sticky**). Portrait and text drift as you scroll (scrubbed over the first 450 px; not a pin). A stat chip at the foot | Yes: scroll-linked drift reads the scroll position. The smooth-scroll library is not needed | His portrait · his `positioning` line · **Book a call** (WhatsApp, prefilled) and **See work** · header pill kept (this meets the owner's first-screen rule). Stats **left out**: no number is cleared (BRIEF D1, Owner rules) |
| 2 | About / journey timeline | 935 | 3,060 | 3.63 | tell the story so a stranger trusts the person | A vertical rail with a dot per dated card; each card fades up as it arrives (7 cards); a year that rolls like a counter; "Read more" on each card (**tap**, expands or opens more text) | Yes: reveal on arrival and tap to expand both work. The year roller is optional | "My path", included by the owner (D1), **only** from `intake/timeline.md`: the degree, Green Soul, independent builds, and the school only if he clears the name. The 2023 to mid-2024 gap is never filled. Fewer cards than the reference, so this section will be shorter |
| 3 | Selected work | 3,995 | 1,072 | 1.27 | show proof, numbered, with tags | A dark band. Numbered rows with tag chips and a media card; the row is a link (**tap**). On the desktop capture this band is pinned for 3,600 px; on the phone it is a plain stretch, and **only the first row appears in the phone frames** | Yes for what was seen. How rows 2–9 are reached on a phone is **not shown** in the capture: unverified | From `projects.ts`, **live work first**, every row keeps its status stamp, illustrations captioned as illustrations. The reference's habit of showing one row on the phone is not copied: this brand has more rows and the status is the proof, so they need a compact list (a plan decision, not measured) |
| 4 | What you get | 5,067 | 633 | 0.75 | name the scope in one glance | A large heading, then a sentence whose words light up in turn as you scroll, then a short list of capabilities (**scroll-linked highlight**) | Yes: it is scroll-position driven | The four `about.blocks` in `site.ts`, as stacked blocks |
| 5 | Services (with prices) | 5,700 | 2,630 | 3.12 | present the offer and the price | Three stacked cards (a card = name, price, bullet list, one-line "for whom"). The stack is plain vertical flow; the custom card carries a second Book a Call | Yes | The 7 services in the owner's order (D2), each with its status line; **no prices**, every card says "Scoped before priced". Seven cards at the reference's density would be about 6,100 px (7.2 screens): the plan must collapse them (name + stamp + one line; tap to open). Estimate, not measured on this brand |
| 6 | CTA band | 8,330 | 630 | 0.75 | invite a conversation | A heading, a chat-bubble prompt ("Have something in mind?") and a "Let's Talk" chip (**tap**) | Yes | A Book a call band to the WhatsApp chat. Fixed first step is the workflow audit in `site.ts` `audit`: fixed in scope, no price |
| 7 | Testimonials | 8,960 | 800 | 0.95 | social proof | A horizontal slider of 8 quote cards (**swipe**), page dots 19 × 4 px | Yes (a swipe rail), but the dots fail the 44 px rule | **Left out.** None on file, never invented (B4). Frees about 0.95 screens |
| 8 | FAQ and footer | 9,760 | 1,089 | 1.29 | answer doubts, close | A giant wordmark band, then 8 accordion rows (**tap** to expand, plus-icon). The DOM footer is only the wordmark; the email and its copy button sit in the menu overlay | Yes: an accordion is a tap | FAQ from the FAQs in `services.ts`. Footer: his email with a copy button **and** the call link (the owner's own footer: the reference has no footer pattern to follow here). No giant wordmark |
| | **Total** | | **10,849** | **12.85** | | | | |

Sum check: 935 + 3,060 + 1,072 + 633 + 2,630 + 630 + 800 + 1,089 = 10,849 px = 12.85 screens, against the probe's 12.9 (difference 0.05, well inside 0.6). Source: `capture/report.json` `phone.scrollH` and `sell-probe/heynesh-home.json` `metrics.lengthScreens`.

**Pacing the plan inherits** (from the table, not a decision):
- The reference puts its proof (timeline, work) before its offer and its price at about 7.4 screens; the action is a fixed header pill, so there is no stretch without it.
- Stripping testimonials (0.95) leaves 11.9 screens before this brand adds four more services and five more work rows. The gate is a soft 11 screens with at most 3 screens without an action (`sell-probe` `gates`). The plan must compress the work list and the service cards, or spend the gate knowingly.
- Interaction budget: 0 pinned screens; tap-to-expand (timeline, FAQ, service cards, work rows); one swipe rail (reference testimonials, left out); one sticky element (the header pill).

## 3. Interaction patterns and the phone verdict

| Pattern | Seen in | Native scroll, phone | This brand |
|---|---|---|---|
| Sticky header pill with the call | all frames | yes (a fixed element) | **Keep**, own look. It is also how the first-screen rule is met |
| Scroll-scrubbed drift in the hero | section 1 | yes, if done with scroll position, not a pin | optional, calm until touched |
| Cards that reveal on arrival | section 2 | yes | keep, once, no replay on the way back |
| Year that rolls like a counter | section 2 | yes but costs script | optional, skip if it risks readability |
| "Read more" on a card | section 2 | yes (tap) | keep for the path rows and the work rows |
| Words that light up as you scroll | section 4 | yes | optional on a short line |
| Cursor labelled "drag / click" | desktop only (`div.drag-wrap`, fixed, hover) | **no**: it needs a pointer | **Left out** on phones; no hover-only meaning |
| Pinned work stage | desktop only (3,600 px) | not applicable: phone shows no pin | not planned; owner's gates allow at most 1 pinned screen |
| Testimonial swipe rail | section 7 | yes (swipe) | **Left out**: no testimonials exist |
| FAQ accordion | section 8 | yes (tap) | keep; 44 px rows |
| Smooth-scroll library | desktop capture (`lenis` class) | not needed on a phone | do not use |

## 4. Probe misses recorded

| Probe | What it said | What is true | Cause | Status |
|---|---|---|---|---|
| `sell-probe` check "the action in the first screen" | "no button matching 'Book a Call' found", buys 0 on all 49 steps | The header pill is on every filmstrip tile (an `<a>` to the booking page inside `.mobile-menu-wrap`) | The probe's own first-seconds scan did see a button: `metrics.intro.cta = "Book a Call"` at 351 ms. The scroll scan then counted none. `scan()` in `engine/tools/sell-probe.js` sets `sticky: !!chrome(b)` for any button inside a fixed or sticky block of 260 px or less, and the header is exactly that; the landing check then reads no un-chromed button. **Not re-run, so this is the most likely cause, unverified** | Open. Engine fix for the site's later gate: a landing page's fixed header button must count as the action, since the owner's rule counts the pill |
| `cro-probe` check 3 "no CTA found" and "no sticky CTA" | no CTA | same pill | Verified in code: `engine/tools/cro-probe.js` lines 94 to 96 look only for buy or shop words (`add to cart`, `shop`, `explore`, `order`, `get `…) and skip anything inside a nav. "Book a Call" matches none of them | Open. Add a booking-word list for service pages |
| `sell-probe` check "first second": "no readable headline in the first 6 s" | headline missing | The 1 s filmstrip tile shows the headline; the later scan read `Webflow, Applied Differently.` at y 491 | `firstScreen()` accepts a heading only when it is on screen with opacity of 0.6 or more and nothing else sits on its centre point. The hero text is mid-reveal and a fixed loader layer (`div.nesh-logo-preload-wrap`) and fixed portrait layer (`div.profile-img-wrap`, z-index 1,000) are in the capture. Which of the two fails was **not isolated**: unverified | Open. Treat the tile as the truth for this reference; for this brand the probe must pass for real |
| `sell-probe` "longest stretch without the action: 11.5 screens" | fail | Zero, because the pill is always on screen | Follows from the first miss | Do not quote 11.5 as a fact about the reference |

## 5. What the plan takes and does not take

**Takes (as structure only):** the section order; a sticky call pill; a story timeline before the proof; numbered work rows with tags; a "what you get" scope block before the offer; offer cards; an invitation band; an FAQ accordion; a short closing footer.

**Adapts:** timeline length (this brand has fewer rows); work rows (more of them, stamp-led); service cards (7 instead of 3, collapsed, no prices); footer (email, copy, call link).

**Leaves out, with the owner's reason:** hero stats ("none is cleared") · client logo strip ("no logos cleared") · testimonial slider ("none on file", never invented) · prices ("scoped before priced", owner 2026-11-29) · the hover cursor and the pinned work stage (not available or not allowed on a phone).

## 6. do_not_copy

1. Every word of the reference: headlines, intro, timeline, work blurbs, service text, FAQ answers, button labels.
2. The giant wordmark behind the portrait and the wordmark band above the FAQ.
3. The `#ffff23` yellow and the beige ground.
4. The typefaces (PP Neue Montreal and the second face, Tr 3 A).
5. The trait chips (the five words beside the portrait).
6. The stats and the "80+" claim.
7. The testimonials, with their names and companies.
8. The client names and the nine work rows.
9. The videos and images (36 videos, 58 images in `capture/report.json`).
10. Every line of code: the GSAP bundle and its plugins, ScrollSmoother, Lenis, Swiper, Webflow interactions, the counter-roller markup.
11. The "drag / click" cursor look and the chat-bubble CTA artwork.
12. The three-plan price structure (a retainer, a starter, a custom tier).

## 7. Open points for the plan

1. Work rows on a phone: the capture shows one row only. The plan sets a compact list for 14 rows and the owner sees it at the gate.
2. The service cards: collapsed by default to hold the page near the 11-screen guide.
3. Probe fixes (section 4) are engine work; the plan's gate for "Book a call on the first phone screen" needs a probe that counts a fixed header button, or it is checked by film.
4. Timeline questions already in `BRIEF.md` (school and university names, Green Soul title) stay open for the owner.
