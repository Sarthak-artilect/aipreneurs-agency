# Pique V3 — Step 4: page plan (structure and content only)

> **Status: APPROVED by the owner, 2026-11-15.**
> Owner decisions (§8): 1 plan approved as drafted · 2 Safety section kept with visible [needs client input] answers · 3 every "Join the waitlist" opens the one-field email sheet · 4 audience tabs 2–4 use **named SAMPLE creators with AI portraits** (cost to be quoted before generating; keywords per tab still from the approved set where possible) · 5 copy ledger (§6) not separately reviewed: treat as approved-with-plan, re-confirm at build review.
> Structure and content only. **No colours, fonts or visual style here**: that is step 5 (design system options), reviewed separately.
> Binding inputs: `../../research/v3/HARVEST.md` (owner-approved 2026-11-15: section order + "Pique version" column), `../../research/v3/creatorflow/AUDIT.md`, `../../research/v3/inro/AUDIT.md`. Facts only from `../../source/brand.json`; gaps from `../../source/missing.md`.
> Machine-readable twin for the wireframe review page: `page-plan.json`.

**Field shorthand:** `bj.headline` = `brand.json` → `headline`; `bj.problem[1]` = second line of `problem`; `brief.H` = section headings printed on the owner's brief (`brief/pique-brief.png`, already in V2 `lib/brand.js` `HEADINGS`: "How It Works", "Core Features", "Who It's For", "Why It Wins", "Business Model", "The Problem", "The Solution").
**Tags:** `SAMPLE` = illustrative demo content, labelled on screen in every frame · `[needs client input]` = a visible gap, never filled with an invented line · `LEDGER` = new UI copy, listed in §6 for the owner.

---

## 1. Page goal

| | |
|---|---|
| **Goal** | A cold visitor from Instagram (phone first) understands in 5 seconds that Pique turns Instagram comments into DMs, leads and tracked results for creators, **feels it work** in under 1 second by tapping a keyword, and leaves an email for the launch. Pique is pre-launch (`bj.status` "Coming soon"): no reviews, counts or prices exist, so the page sells with the operable demo, the brand's own lines and an honest founding-creator invitation, and never with invented proof. |
| **Primary action (one, everywhere)** | **Join the waitlist** → email only. |
| **Secondary action** | **See how it works** (text link) → the Engage / Capture / Convert tabs (`#how-it-works`). Inside the hero, *using the demo* is the engagement step, not a competing button. |
| **Success** | Visible success state ("You're on the list", founding-creator card). Preview posts nowhere. Every CTA, the form and the demo carry `data-track` (§4). |
| **Length** | 12 sections ≈ 8.7 phone screens (Inrō: 19.6; CreatorFlow: ~16). No pinned scroll anywhere. |

## 2. Sections (approved order)

How HARVEST rows that are not in the proposed order are carried (no section is dropped):
- **Row 3 Product map** (6 features as live mocks) → folded into **#5 Engage / Capture / Convert**: each step shows its 2 `bj.features` inside the one changing mock.
- **Row 8 How it works** (3 steps + starter recipes) → steps = **#5** tabs (`bj.how_it_works` verbatim); starter recipes = **#4** recipe cards.

### 2a. Overview

| # | Section `id` | Job | Learns from | V2 mechanic reused | CRO items (§2c) |
|---|---|---|---|---|---|
| 0 | Header `nav` | Wayfinding + CTA after the hero | CF + Inrō (sticky CTA) | `header` + `hideOnScroll` | 2, 3, 12, 16 |
| 1 | Hero `hero-demo` | 5-second test + feel the product in < 1 s + first ask | **CF** (outcome headline + product); made operable | `hero-wall`: `autoType`, `markWave`, `toastStack`, `comment()`, `PERSONA`, `DEMO`, SSR prerender | 1, 2, 3, 4, 7, 14, 15, 16, 20 |
| 2 | Where it works `surfaces` | Name the surfaces (post, Reel → DM) + first trust line under the hero | **CF** | `comment()`, `playInView` | 5, 6 |
| 3 | Before / after `by-hand` | The pain and the fix on one list | **CF** (best single section) | `comment()`, `markWave`, `crossfade` | 6, 5 |
| 4 | Use-case recipes `recipes` | Teach the mechanic as copyable recipes; feed the hero | **Both** (CF keyword cards + Inrō scenario headlines) | `toastStack` (mini), `playInView`, hero `setKeyword` | 13, 6, 18 |
| 5 | Engage / Capture / Convert `how-it-works` | How it works + the 6 features, one mock | **Inrō** (auto tabs + progress + pause) | `chapters` stage content (big comment, DM + link card, lead row, Snapshot rows), `crossfade`, `problem-solution` marker | 6, 20 |
| 6 | Audience tabs `audience` | "Is this for me?" self-select | **CF** | `audience` section almost whole (tabs, `crossfade`, `markWave`) | 17, 6 |
| 7 | Safety `safety` | Ban / account fear, named as the headline | **Inrō** | `plans-faq` accordion | 6, 11 |
| 8 | Why it wins `why` | Differentiation + founding-creator invitation (pre-launch proof substitute) | **Neither** (Pique is pre-launch) | `features` tick draw, `waitlist` founding card markup | 5, 11, 3 |
| 9 | Plans `plans` | Cost shape before the ask | **CF** (later: plan recommender) | `plans-faq` cards | 7, 8 |
| 10 | FAQ `faq` | Remaining objections, search-style | **Both** | `plans-faq` accordion + FAQ list | 6, 10 |
| 11 | Final CTA `waitlist` | Last ask: result → form → success | **Both** (CF dashboard count-up + Inrō check row) | `waitlist` (form, crossfade, founding card, toast) + `chapters` 03 Snapshot counters | 2, 5, 8, 9, 18, 19, 20 |
| 12 | Footer `footer` | Close, honest gaps, legal | **Neither** (no mega footer pre-launch) | `footer` | 10, 18, S6 |
| — | Phone sticky bar `sticky-join` | CTA always in the thumb zone | CF (`ik-sticky`) | V2 phone pill; engine starter `lib/sticky-bar.js` (port on request) | 3, 16 |
| — | Waitlist sheet `join-sheet` | One tap from any CTA to the email field | new (CRO §2) | `waitlist` form component | 9, 19 |

### 2b. Section detail

#### 0 · Header `nav`
| | |
|---|---|
| Content | Leaf mark + "Pique" (logo `[needs client input: logo file]`, SVG rebuild from V2) · anchors: How it works · Use cases · Who it's for · Plans · FAQ (`brief.H` + LEDGER "Use cases") · `bj.status` "Coming soon" · **Join the waitlist** |
| 1440 | One slim bar. Logo left, 5 anchors, status, solid CTA right. Sticky; compacts after 8 px; CTA never hides |
| 390 | Logo + "Coming soon" dot + menu (44 px). **No solid CTA in the phone header while the hero CTA is on screen** (Inrō's 3-buttons fault); the bottom sticky bar takes over after the hero. Anchors in a sheet. Hides on scroll down |
| Interaction | Anchor taps scroll smoothly; menu sheet |
| Reuses | V2 `header/section.js`, `hideOnScroll` |

#### 1 · Hero `hero-demo` (signature: the visitor does it)
| | |
|---|---|
| Content | Eyebrow: "Coming soon" (`bj.status`) + "Instagram comment-to-DM for creators" (LEDGER, condensed from `bj.category`) · H1 **"Turn audience interest into growth."** (`bj.headline`) · Subhead **"Pique helps creators turn comments, DMs, and engagement into leads, conversations, and customers."** (`bj.subhead`) · Demo: SAMPLE post card (Ananya, `@ananya.explains`, AI portrait, caption "Comment GUIDE and I'll DM you my free guide.") · SAMPLE comment window · keyword field "Type the word" · chips **GUIDE / LINK / FREE** (labelled Example) · "DM sent · @handle" toasts · "Replied to n of n" counter · CTA **Join the waitlist** · line "Freemium entry" (`bj.business_model[0]`) + text link **See how it works** |
| SAMPLE | Ananya + portrait, handle, caption, ~40 comments + handles (V2 `DEMO.comments`), toasts, counter |
| Gaps | none in the hero (logo file only, flagged in the footer) |
| 1440 | Split ~45 / 55. Left: eyebrow, H1, subhead, field, chips, CTA + line. Right: the demo stage (post card on top, comment wall of 2–3 tracks below, toast stack + counter at the bottom-right). All inside 900 px |
| 390 | One column, everything in the first 844 px (§3): H1 → subhead → one-line post card → 4-row comment window → field → chips → CTA → line. Toasts land **inside** the comment window (no extra height). Chips are the main phone path (no keyboard) |
| Interaction | Type or tap a keyword → matching comments light in a wave and each gets "✓ DM sent" (< 100 ms first change, whole payoff < 1 s) → toasts stack, counter ticks. No input for 3 s → the field types GUIDE by itself (no focus, no keyboard on phone); first touch hands control back. No match → helper "No trigger: try GUIDE". Recipe cards (#4) can load their keyword here (`setKeyword`). Reduced motion: payoff frame (GUIDE matched) from markup |
| Learns from | **CF**: outcome headline + product in the hero + trust under it. Fixes CF/Inrō: watch-only → operable; mock below fold → in first phone screen; slogan H1 (Inrō) → outcome H1 |
| Reuses | `hero-wall/section.js` almost whole: `autoType`, `markWave`, `toastStack`, `comment()`, `words`/`markWords`, `PERSONA`, `avatar()`, `DEMO`, SSR prerender (H1 is the LCP). Change: the wall behind the H1 becomes a bounded comment window (no text over text) |
| CRO | 1 (category + audience + next step in live text), 2 (one solid CTA), 3, 4 ("Join the waitlist" = the outcome for pre-launch), 7 ("Freemium entry" before the ask), 14 adapted (product working in first phone screen), 15 (prerendered, ≤ 2.5 s LCP), 16 (44 px chips and field, CTA in thumb zone), 20 (real `<input>`, `aria-live` on toasts) |

#### 2 · Where it works `surfaces`
| | |
|---|---|
| Content | Heading LEDGER "Works where your audience comments" · line **"A viewer comments on a post or Reel."** (`bj.how_it_works[0].body`) · 2 surface cards: **Post** and **Reel**, each a SAMPLE comment row → arrow → SAMPLE DM bubble · one gap line "Stories, Live and other channels: [needs client input]" · text link LEDGER "Is it safe for my account? →" (`#safety`) |
| SAMPLE | 2 comment rows, 2 DM bubbles, handles |
| Gaps | channels beyond Instagram posts and Reels (`missing.md`) |
| 1440 | Short band directly under the hero: heading left, 2 cards right, gap line + safety link under them |
| 390 | Heading, then the 2 cards **side by side** (no rail, nothing off-screen), then the line and link. ~360 px |
| Interaction | In view (≥ 50 %): each comment row drops into its DM bubble (≈ 600 ms), tap a card to replay. Reduced motion: DM shown |
| Learns from | **CF** triggers section, limited to what `brand.json` says (CF shows 4 surfaces; Pique can only claim 2) |
| Reuses | `comment()`, `playInView` (tap to replay) |
| CRO | 5 adapted (honest product fact + safety path within one scroll of the hero CTA), 6 ("where does it work?") |

#### 3 · Before / after `by-hand`
| | |
|---|---|
| Content | Heading **"Manual replies are slow and inconsistent."** (`bj.problem[1]`) · segmented toggle **By hand ↔ With Pique** (LEDGER) · one card: the same 6 SAMPLE comments. *By hand*: each row "no reply yet" (LEDGER), caption **"Leads, freebies, and sales conversations get lost in DMs."** (`bj.problem[2]`). *With Pique*: each matching row "✓ DM sent", caption **"Pique sends the right DM, resource, or link instantly."** (`bj.how_it_works[1].body`) |
| SAMPLE | 6 comments + handles, statuses |
| Gaps | none |
| 1440 | Heading left; one wide card right with the toggle on top. Not two side-by-side cards (keeps one comparison, same as phone) |
| 390 | Heading, toggle (full width, 48 px), the card below. **One card, toggled in place** (fixes CF's rail that hid the "after") |
| Interaction | Tap the toggle → statuses flip with a top-to-bottom wave, < 1 s. If untouched for 1.2 s while ≥ 50 % in view, it flips once by itself, then waits (6b fix round 1, L8; was 2.5 s at 60 %). Reduced motion: shows "With Pique", toggle swaps instantly |
| Learns from | **CF** `#why` (same comment list, "no reply" vs "DM sent") |
| Reuses | `comment()`, `markWave`, `crossfade` |
| CRO | 6 (the pain answered where it is named), 5 adapted (shows rather than claims) |

#### 4 · Use-case recipes `recipes`
| | |
|---|---|
| Content | Heading LEDGER "Start with one keyword" · 3 recipe cards, each: scenario headline (verbatim `bj.problem` line) → feature name (verbatim `bj.features`) → keyword chip (Example) → SAMPLE mini DM → result chip. **GUIDE**: "Leads, freebies, and sales conversations get lost in DMs." / "Freebie / link delivery" / DM "Here's the free guide you asked for. Tap below to grab it." + link card "Free guide · your link here" / "✓ DM sent". **FREE**: "Creators get attention, but miss conversion opportunities." / "Lead capture" / DM LEDGER "Where should I send it? Reply with your email." / "✓ Lead captured". **LINK**: "Manual replies are slow and inconsistent." / "Keyword triggers" / DM LEDGER "Here's the link you asked for." + link card / "✓ Link sent". Each card: text button LEDGER "Try GUIDE in the demo ↑" |
| SAMPLE | keywords (owner-approved examples), comments, DMs, link cards, result chips |
| Gaps | none (no setup-time claim: "5 minutes" is not used) |
| 1440 | 3 cards in a row, heading above |
| 390 | Swipe rail with the next card peeking + 3 progress dots (each card ~300 px wide). Same in-view play per card as it snaps in |
| Interaction | Tap a card → its comment → DM → result plays in place (< 1 s). "Try … in the demo ↑" → smooth scroll to the hero and `setKeyword` types it (payoff on arrival). Reduced motion: finished cards, keyword swaps instantly |
| Learns from | **Both**: CF keyword-recipe cards (keyword → mini DM) + Inrō scenario headlines (here the brand's own problem lines, no Inrō phrasing) |
| Reuses | `toastStack` (1-row mini), `playInView`, new export `setKeyword()` on the hero |
| CRO | 13 adapted (cards sell: one job, one visual, one action, whole card tappable), 6, 18 (each card leads somewhere) |

#### 5 · Engage / Capture / Convert `how-it-works`
| | |
|---|---|
| Content | Eyebrow **"How It Works"** (`brief.H`) · sub **"Pique is a creator conversion platform that automates audience engagement workflows — from comment-to-DM to lead capture and conversion tracking."** (`bj.solution`) · 3 tabs, `bj.how_it_works` verbatim: **01 Engage** "A viewer comments on a post or Reel." → features "Comment-to-DM automation", "Keyword triggers" · **02 Capture** "Pique sends the right DM, resource, or link instantly." → "Freebie / link delivery", "Lead capture" · **03 Convert** "Creators collect leads, drive actions, and track outcomes." → "Campaign analytics", "Simple creator workflows". One mock: 01 comment with the keyword lit + trigger chip "GUIDE → DM" · 02 DM with link card + email capture row · 03 lead row lands + 2 Snapshot rows "Leads Captured 312", "Link Clicks 189" + mock button "Create Flow" (`bj.ui_mock`) |
| SAMPLE | comment, DM, link card, lead row, the 2 counters, "Create Flow" (non-clickable mock) |
| Gaps | none. Grouping of the 6 features under the 3 steps is our editorial choice (LEDGER, owner to confirm) |
| 1440 | Left: vertical tab list (number, title, body, its 2 features) with a progress line on the active tab + pause button. Right: the one mock |
| 390 | Tabs as a 3-segment row (48 px) with the progress line under it, pause button at the end; active step's body + 2 features; the mock below. Same auto-advance and timing |
| Interaction | Auto-advances only while ≥ 50 % in view (~5 s per step), **one cycle, then rests on 03**. Tap a tab or pause → control stays with the visitor. Mock crossfades per step (≈ 420 ms). `bj.solution`: "creator conversion platform" gets the marker when the section enters (V2 moment 3). Reduced motion: no auto-advance, 01 shown, taps swap instantly |
| Learns from | **Inrō** auto-advancing accordion + progress + pause (one mock changes); fixes CF's static bento and Inrō's 2,700 px stacked feature cards |
| Reuses | `chapters` stage content (big comment, DM face-up + link card, lead row, Snapshot rows), `crossfade`, `problem-solution` marker. New generic helper `autoTabs(list, {dwell, onStep})` (propose to the engine at stage 9) |
| As built (6b fix round 1, M2 + M3) | The stage is the hero's own phone and dashboard at hero scale (hero-demo `phoneScreen`, `ph3Card`, `dashCard`), walking one SAMPLE viewer through **FREE** (a lead only moves on FREE, as in the hero): 01 the comment posts on the phone + "FREE → DM" · 02 the phone pushes to the DM (email asked, viewer replies, "✓ Lead captured by Pique") · 03 the dashboard: the viewer's row lands, Comments Triggered / DMs Sent / Leads Captured +1 (312 → 313). The screen not in the step dims to 45 %; on phones 03 is the hero's dark dashboard card over the crop. "Create Flow" is not in #5 (the hero dashboard has none). The solution line is lead text (20 / 24 px) with one fern underline under "creator conversion platform" |
| CRO | 6 ("how hard is it?"), 20 (pause control, keyboard tabs, `aria-selected`) |

#### 6 · Audience tabs `audience`
| | |
|---|---|
| Content | Eyebrow **"Who It's For"** (`brief.H`) · 4 tabs, `bj.audience` verbatim: "Creators and educators" · "Coaches and consultants" · "Digital product sellers" · "Small creator-led brands" · each tab swaps a mini demo: SAMPLE creator (tab 1 Ananya; tabs 2–4 monogram + role only, no names or portraits), a SAMPLE caption, Example keyword, 6 SAMPLE comments with matches lit. Keywords: GUIDE · FREE · LINK · **PRICE** (PRICE not yet approved, LEDGER) |
| SAMPLE | creators, captions, comments, keywords |
| Gaps | owner: approve PRICE or reuse LINK for brands; approve monogram personas |
| 1440 | Tabs as a vertical list left; mini demo right |
| 390 | Tabs in a horizontal snap rail (tapped tab scrolls to centre), mini demo below |
| Interaction | Tap a tab → demo crossfades (420 ms) → matches light in a wave (< 1 s total). First tab plays on entry. Reduced motion: tab 1 matched, swaps instant |
| Learns from | **CF** "same tool, different jobs" tabs; CF swaps a static card, Pique swaps a live demo |
| Reuses | V2 `audience/section.js` (tabs, `crossfade`, `markWave`, `EXAMPLES`) |
| CRO | 17 (findability: pick your path), 6 ("is it for me?") |

#### 7 · Safety `safety`
| | |
|---|---|
| Content | Headline question LEDGER **"Is Pique safe for my Instagram account?"** · 3 short cards, each a question with one answer line `[needs client input]`: "How does Pique connect to Instagram?" · "Will my followers get spammed?" · "Who sees my audience's data?" (all LEDGER) · no Meta, partner, API or compliance badge |
| SAMPLE | none |
| Gaps | Meta / platform status, rate limits, data handling (`missing.md`). **Cannot go live unanswered** (owner decision 2) |
| 1440 | Question as the headline left, 3 cards right |
| 390 | Headline, 3 stacked cards (~110 px each), ~480 px total |
| Interaction | none beyond a quiet reveal (this section must read as calm and factual) |
| Learns from | **Inrō** "Is it safe?" as a headline section; placed at screen ~6 not ~10, and linked from #2 right under the hero |
| Reuses | `plans-faq` accordion styles (cards static) |
| CRO | 6 (the #1 category objection), 11 (no invented badges) |

#### 8 · Why it wins `why`
| | |
|---|---|
| Content | Eyebrow **"Why It Wins"** (`brief.H`) · 4 lines, `bj.why_it_wins` verbatim: "Built for creator conversions, not generic chat automation" · "Faster setup than complex flow builders" · "Tracks what engagement actually drives business results" · "India-friendly pricing with global SaaS positioning" · Founding-creator card (preview, unnamed: "Founding creator" + "Your name" slot, LEDGER) with "Founding-creator price: [needs client input]" · CTA **Join the waitlist** |
| SAMPLE | the card is labelled "Preview card" |
| Gaps | founding price amount, what founding creators get |
| 1440 | 4 lines left as a large list; card + CTA right |
| 390 | Lines stacked, card below, CTA under the card |
| Interaction | Lines draw a tick each in view (320 ms, 90 ms stagger). The card is the same component the final form personalises on submit (#11) |
| Learns from | **Neither** (both rivals use reviews; Pique has none). HARVEST row 10: `why_it_wins` + founding-creator waitlist, no invented proof |
| Reuses | `features` tick draw, `waitlist` founding card markup |
| CRO | 5 adapted (the brand's own case + a real offer next to the ask, never fake proof), 11, 3 (mid-page CTA) |

#### 9 · Plans `plans`
| | |
|---|---|
| Content | Eyebrow **"Business Model"** (`brief.H`) · heading LEDGER "Plans" · sub **"India-friendly pricing with global SaaS positioning"** (`bj.why_it_wins[3]`) · 3 cards, `bj.business_model` verbatim: "Freemium entry" · "Paid creator plans" · "Team / agency upgrades" · each with "Price: [needs client input]" · one CTA **Join the waitlist** under the cards |
| SAMPLE | none |
| Gaps | prices, currency, free-tier limits (`missing.md`). "Your plan in 3 clicks" recommender waits for prices |
| 1440 | 3 equal cards (no featured plan: no prices yet), CTA centred under |
| 390 | 3 compact stacked cards (not a rail: nothing hidden), CTA under. ~520 px |
| Interaction | none (quiet reveal). Later: CF-style 3-question recommender once prices exist |
| Learns from | **CF** (plan recommender later); avoids Inrō's 5,000 px phone compare table |
| Reuses | `plans-faq` cards |
| CRO | 7 (cost shape before the final ask), 8 adapted ("Freemium entry" as the risk line) |

#### 10 · FAQ `faq`
| | |
|---|---|
| Content | Heading LEDGER "Questions" · 8 search-style questions (LEDGER), answer = facts where they exist, else one `[needs client input]` line: "Is Pique free?" → "Freemium entry" (`bj.business_model[0]`) + limits [needs] · "Does Pique work with Reels?" → "A viewer comments on a post or Reel." (`bj.how_it_works[0].body`) · "How is Pique different from other DM tools?" → "Built for creator conversions, not generic chat automation" (`bj.why_it_wins[0]`) · "Is Pique safe for my Instagram account?" → link to #safety · "How long does setup take?" → "Faster setup than complex flow builders" (`bj.why_it_wins[1]`) + time [needs] · "Where do my captured leads go?" [needs] · "When does Pique launch?" → "Coming soon" (`bj.status`) + date [needs] · "What do founding creators get?" [needs] |
| SAMPLE | none |
| Gaps | listed per answer |
| 1440 | Sticky title left, accordions right (CF layout). FAQPage schema only for answered questions |
| 390 | Title, then accordions (rows ≥ 56 px) |
| Interaction | Accordion open/close (320 ms); one open at a time |
| Learns from | **Both**: CF sticky title layout + schema; Inrō real search-query questions (no competitor named in Pique's copy) |
| Reuses | `plans-faq` accordion + `FAQ` array |
| CRO | 6, 10 (contact question routes to the footer contact, `[needs client input]`) |

#### 11 · Final CTA `waitlist`
| | |
|---|---|
| Content | Campaign Snapshot mock **"Campaign Snapshot · Last 7 days"**: "Comments Triggered 1,248" · "DMs Sent 1,103" · "Leads Captured 312" · "Link Clicks 189" · "Create Flow" (`bj.ui_mock`, all **SAMPLE**, button non-clickable) · heading **"Join the waitlist"** (owner: plain ending) · **"Pique — creator conversations that convert."** (`bj.tagline`) · check row, verbatim lines only: "Freemium entry" (`bj.business_model[0]`) · "Comment-to-DM automation" (`bj.features[0]`) · "Coming soon" (`bj.status`) · form: email + **Join the waitlist** · consent line `[needs client input]` · preview note LEDGER "Concept preview: this form doesn't send or store anything." · success: label → "✓ You're on the list" (LEDGER), founding-creator card rises with the visitor's name, "Founding-creator price: [needs client input]", one toast |
| SAMPLE | Snapshot numbers, "Create Flow", card labelled "Preview card" |
| Gaps | consent wording, founding price, launch mechanics |
| 1440 | Split: heading, tagline, check row, form left; Snapshot right |
| 390 | Heading → tagline → form (thumb zone) → check row → Snapshot below. **The form comes before the Snapshot on phone** so the ask is never pushed down |
| Interaction | Snapshot numbers count up once in view (≈ 900 ms). Submit: validate → label crossfades → card rises above the form → name gets marked → toast. Phone: blur, wait for the keyboard to close (≤ 300 ms), then the same sequence. Reduced motion: final numbers, card appears at once |
| Learns from | **Both**: CF close CTA with a dashboard counting up (never a full-bleed accent panel); Inrō CTA + check row |
| Reuses | `waitlist/section.js` (form, `crossfade`, founding card, `toastStack`, keyboard wait) + `chapters` 03 Snapshot rows, `formatNumber` |
| CRO | 2, 5 adapted (result mock + brand lines beside the form), 8 (check row = honest safety nets), 9 (one field, real label, consent, success state), 18, 19 (form tracked), 20 |

#### 12 · Footer `footer`
| | |
|---|---|
| Content | Leaf + "Pique" · `bj.tagline` · `bj.domain` "usepique.io" · © company `[needs client input]` · Privacy / Terms `[needs client input]` (marked unbuilt before the tap) · contact `[needs client input]` · **Open questions for Pique** block (every gap in one place: prices, limits, founding price, launch date, safety answers, channels, contact, consent, logo file, founder / company, legal) · "Concept preview" note |
| 1440 | One row + the open-questions block |
| 390 | Stacked, ~300 px |
| Interaction | none |
| Learns from | **Neither** (no mega footer, no compare pages pre-launch) |
| Reuses | `footer/section.js` |
| CRO | 10, 18, S6, S10 (unbuilt links marked) |

#### Shell · phone sticky bar `sticky-join` and waitlist sheet `join-sheet`
| | |
|---|---|
| Sticky bar | Phone only. **Join the waitlist**, full width, bottom safe area, ≥ 48 px. Appears once the hero CTA leaves the screen; hidden over #11 (the form is there), while the menu or sheet is open and while any input has focus. Desktop: the sticky header CTA does this job |
| Sheet | Every "Join the waitlist" button except the final form's submit opens one sheet: email field (focused), button, consent line, same success state as #11. Phone: bottom sheet above the keyboard; desktop: centred dialog. No-JS fallback: `href="#waitlist"`. Owner decision 3 (alternative: all buttons scroll to #11) |
| CRO | 3, 9, 16, 19, S7 |

### 2c. CRO checklist adapted to a pre-launch SaaS landing (target ≥ 17 / 20, every ★ at 1)

| # | ★ | Item | Adapted meaning for Pique | Where |
|---|---|---|---|---|
| 1 | ★ | 5-second test at 390 | Category + audience in live text (eyebrow + subhead) + next step, above 844 | #1 |
| 2 | ★ | One primary action per screen | One solid "Join the waitlist" per screen; phone header has no CTA during the hero; recipe and tab actions are text-level | all |
| 3 | | CTA first screen, then sticky | Hero CTA ≤ 700 px; phone sticky bar; desktop sticky header; mid-page CTAs in #8, #9 | #0, #1, #8, #9, shell |
| 4 | | CTA states the outcome | "Join the waitlist" is the real outcome pre-launch; one wording everywhere | §4 |
| 5 | ★ | Proof within one scroll of every ask | **No real proof exists.** Honest substitute: the operable demo (#1), brand facts (#2, #8), the founding offer (#8), result mock labelled SAMPLE (#11). Reviewer must score against this, not against invented quotes | #1, #2, #8, #11 |
| 6 | | Objections where they arise | §5 objection map | many |
| 7 | | Price before the ask | "Freemium entry" in the hero line; plan shapes in #9; prices `[needs client input]` | #1, #9 |
| 8 | | Risk reversal near the action | "Freemium entry", check row, consent line; no "no card" or "cancel anytime" until confirmed | #1, #11 |
| 9 | ★ | Forms minimal and honest | Email only, real label, consent line, visible success, "preview" note | #11, sheet |
| 10 | | Contact paths real | `[needs client input]`; nothing invented | #12 |
| 11 | ★ | Nothing invented | Every demo item tagged SAMPLE; no counts, ratings, badges, countdowns, setup times | all |
| 12 | | Navigation short | 5 anchors + CTA | #0 |
| 13 | | Cards sell | Recipe cards: problem → feature → keyword → DM → result, whole card tappable | #4 |
| 14 | | Product essentials first phone screen | Adapted: the working demo + CTA inside 844 | #1, §3 |
| 15 | | Speed | Prerendered hero, LH mobile ≥ 85, LCP ≤ 2.5 s (rivals: 62 / 58) | #1 |
| 16 | | Thumb zone | ≥ 44 px targets (rivals: 24 / 132 and 98 / 114 under 44), sticky bar bottom | all |
| 17 | | Findability | Audience tabs + anchors | #6, #0 |
| 18 | | No dead ends | Every section ends in a next step; page ends on the form; unbuilt links marked | #4, #11, #12 |
| 19 | ★ | Bag flow works and is measured | Adapted: waitlist flow works end to end (preview) and every CTA, the form and demo events carry `data-track` (§4) | #11, sheet |
| 20 | | Funnel accessibility | Keyboard order hero → CTA → form, pause on auto tabs, skip link, reduced motion, CTA contrast ≥ 4.5 : 1 | all |

## 3. Hero: first phone screen (390 × 844)

Measured order, top to bottom (target positions in CSS px; the builder confirms with `cro-probe`). Everything the visitor needs sits above **~730 px**, leaving ~110 px for iOS Safari's bottom bar.

| Order | Element | y (px) | Height | Must |
|---|---|---|---|---|
| 1 | Header: leaf + "Pique", "Coming soon" dot, menu | 0–56 | 56 | No solid CTA here |
| 2 | Eyebrow: "Coming soon" · "Instagram comment-to-DM for creators" | 72–92 | 20 | Category in live text (5-second test) |
| 3 | H1 "Turn audience interest into growth." | 100–220 | ~120 (3 lines) | LCP, prerendered |
| 4 | Subhead (`bj.subhead`, verbatim) | 232–298 | ~66 (3 lines) | Names the audience ("creators") |
| 5 | SAMPLE post card, one line: Ananya avatar + caption + SAMPLE tag | 314–366 | 52 | Tells the visitor what the keyword is for |
| 6 | SAMPLE comment window, 4 rows (toasts land inside it) | 366–506 | 140 | Where the payoff is seen |
| 7 | Keyword field "Type the word" + "✓ n sent · SAMPLE" pill | 518–574 | 56 | Real input, 16 px text (no iOS zoom) |
| 8 | "Try" + chips GUIDE · LINK · FREE (Example) | 582–626 | 44 | Main phone path, no keyboard |
| 9 | **Join the waitlist** (solid, full width) | 642–698 | 56 | The only solid button on screen |
| 10 | "Freemium entry" · **See how it works ↓** (text link, 44 px tap area) | 706–730 | 24 (+ tap pad) | Cost shape + secondary action |

Payoff timing: chip tap → first lit row < 100 ms → all matches lit + "DM sent" toasts + counter done < 1 s. Idle 3 s → autoplay types GUIDE. Keyboard open (visitor taps the field): the field scrolls to sit above the keyboard with at least 2 comment rows visible above it.

## 4. CTA map (one wording only: **Join the waitlist**)

| # | Location | Label | Style | Target | `data-track` |
|---|---|---|---|---|---|
| 1 | Header (desktop always; phone only via menu sheet) | Join the waitlist | solid | opens `join-sheet` | `cta_waitlist_nav` |
| 2 | Hero | Join the waitlist | solid | opens `join-sheet` | `cta_waitlist_hero` |
| 3 | Phone sticky bar | Join the waitlist | solid | opens `join-sheet` | `cta_waitlist_sticky` |
| 4 | #8 Why it wins, under the founding card | Join the waitlist | solid | opens `join-sheet` | `cta_waitlist_why` |
| 5 | #9 Plans, under the cards | Join the waitlist | outline (fix rounds 1–2: less than a screen under #8's solid ask on phone and desktop) | opens `join-sheet` | `cta_waitlist_plans` |
| 6 | #11 Final form submit | Join the waitlist | solid | submits (preview: success state, posts nowhere) | `waitlist_submit` |
| 7 | Sheet submit | Join the waitlist | solid | submits (same success state) | `waitlist_submit_sheet` |
| — | Hero, secondary | See how it works ↓ | text link | `#how-it-works` | `cta_how_hero` |
| — | #2 | Is it safe for my account? → | text link | `#safety` | `link_safety` |
| — | #4 each card | Try GUIDE / FREE / LINK in the demo ↑ | text button | scroll to hero + `setKeyword` | `recipe_try` |
| — | Demo events, the visitor's input | (chip, typed match, recipe card) | — | — | `demo_keyword` {kw, source} |
| — | Demo events, autoplay (6b fix round 1, M6) | (autoplay story starts) | — | — | `demo_autoplay` {kw} |
| — | Hero pause / play (WCAG 2.2.2) | Pause demo / Play demo | icon button | stops / restarts the autoplay | `demo_pause` |
| — | #5 pause / play | Pause / Play | button | stops / restarts the auto tabs | `tab_step_pause` |
| — | #11 after joining | Change email | secondary button | renames the card; `waitlist_submit` fires once a visit (a second tap while the keyboard closes is ignored) | `waitlist_change_email` |
| — | Desktop header (fix round 2) | Join the waitlist | outline while #8's or #11's own solid ask is ≥ 50 % in view | opens `join-sheet` | `cta_waitlist_nav` |
| — | Pause / play buttons | — | — | — | carry `data-track-state` = pause \| play (the action taken) |
| — | Other events | by-hand toggle, recipe card replay, FAQ row, FAQ → #safety link, demo "Open" / back / no keyword | — | — | `toggle_byhand`, `recipe_replay`, `faq_toggle`, `link_faq_safety`, `demo_link_tap`, `demo_back`, `demo_nomatch` |
| — | #5, #6 tabs | step / audience names | tabs | in place | `tab_step`, `tab_audience` |

Fallback without JS: every `join-sheet` button is `href="#waitlist"`.

## 5. Objection map

| Objection / problem | Source | Answered in |
|---|---|---|
| "Creators get attention, but miss conversion opportunities." | `bj.problem[0]` | #1 demo (comments become DMs), #4 FREE recipe |
| "Manual replies are slow and inconsistent." | `bj.problem[1]` | #3 before / after (heading), #4 LINK recipe |
| "Leads, freebies, and sales conversations get lost in DMs." | `bj.problem[2]` | #3 caption, #4 GUIDE recipe, #5 02 Capture |
| "There is little visibility into what content actually converts." | `bj.problem[3]` | #5 03 Convert, #8 why_it_wins[2], #11 Snapshot |
| What is this, and is it for me? | likely | #1 eyebrow + subhead, #6 audience tabs |
| Does it work on Reels / posts / Stories? | likely | #2 surfaces, #10 FAQ (Stories `[needs client input]`) |
| Will Instagram ban or limit my account? | likely (#1 in category) | #2 link, #7 safety, #10 FAQ (answers `[needs client input]`) |
| Will it spam my followers or sound like a bot? | likely | #7 safety card 2 `[needs client input]`, #3 (one DM per matching comment) |
| Is it hard to set up? | likely | #5 three steps, #8 why_it_wins[1], #10 FAQ (time `[needs client input]`) |
| Why not ManyChat / another DM tool? | likely | #8 why_it_wins[0], #10 FAQ |
| What will it cost? | likely | #1 "Freemium entry", #9 plans + why_it_wins[3] (prices `[needs client input]`) |
| Where do my leads go? Who sees the data? | likely | #7 card 3, #10 FAQ (`[needs client input]`) |
| When can I use it? What do I get for joining early? | likely | #0 / #1 "Coming soon", #8 founding card, #10 FAQ |
| Who is behind it? | likely | #12 footer (`[needs client input]`) |
| What happens to my email? | likely | #11 / sheet consent line (`[needs client input]`) |

## 6. Copy ledger (new UI lines not in `brand.json`; owner to confirm)

| # | Line | Where | Note |
|---|---|---|---|
| 1 | Instagram comment-to-DM for creators | #1 eyebrow | Condensed from `bj.category` |
| 2 | Type the word | #1 field placeholder | V2 line |
| 3 | Try · Example | #1 chips label | V2 line |
| 4 | DM sent · @handle | #1, #4 toasts | V2 line |
| 5 | Replied to n of n · ✓ n sent | #1 counter / pill | V2 line |
| 6 | No trigger: try GUIDE | #1 helper | V2 line |
| 7 | See how it works | #1 secondary link | new |
| 8 | Works where your audience comments | #2 heading | new |
| 9 | Stories, Live and other channels: | #2 gap line | new (+ `[needs client input]`) |
| 10 | Is it safe for my account? → | #2 link | new |
| 11 | By hand · With Pique | #3 toggle | new |
| 12 | no reply yet | #3 row status | new (no time anchor, avoids an invented "2h") |
| 13 | Start with one keyword | #4 heading | new |
| 14 | Where should I send it? Reply with your email. | #4 FREE DM (SAMPLE) | new |
| 15 | Here's the link you asked for. | #4 LINK DM (SAMPLE) | new |
| 16 | Lead captured · Link sent | #4, #5 result chips | new |
| 17 | Try GUIDE / FREE / LINK in the demo ↑ | #4 card buttons | new |
| 18 | Feature grouping: Engage = Comment-to-DM automation + Keyword triggers; Capture = Freebie / link delivery + Lead capture; Convert = Campaign analytics + Simple creator workflows | #5 | editorial choice |
| 19 | GUIDE → DM (trigger chip) · Pause / Play | #5 mock, control | new |
| 20 | Audience captions + PRICE keyword (tab 4); monogram role-only creators (tabs 2–4) | #6 | PRICE still unapproved from V2; alternative LINK |
| 21 | Is Pique safe for my Instagram account? | #7 headline, #10 | V2 FAQ line |
| 22 | How does Pique connect to Instagram? · Will my followers get spammed? · Who sees my audience's data? | #7 cards | new |
| 23 | Founding creator · Your name · Founding-creator price: · Preview card | #8, #11 card | V2 lines |
| 24 | Plans | #9 heading | V2 line |
| 25 | Questions + the 8 FAQ questions in #10 | #10 | 4 new, 4 from V2 |
| 26 | Use cases | #0 anchor | new |
| 27 | You're on the list | #11 success | V2 line |
| 28 | Concept preview: this form doesn't send or store anything. | #11, sheet | V2 line |
| 29 | Open questions for Pique | #12 | new |

**Added at build (6b + fix round 1), for owner sign-off (fact-check F6):**

| # | Line | Where | Note |
|---|---|---|---|
| 30 | Concept preview. Not the live site. Sample UI, people and example flows are illustrative (portraits are AI-made). Concept UI, not Instagram. | #12 note | extended 6a line; no build-clock year |
| 31 | Comment FREE and I’ll DM you my free training plan. · Comment LINK and I’ll DM you the preset pack. · Comment LINK and I’ll DM you the shop link. | #6 captions (Vikram, Tobi, Meera; SAMPLE) | tab 1 reuses the hero caption |
| 32 | Example keyword | #6 | V2 line |
| 33 | Sample · AI portrait | #6 portrait tag | fix round 1 F4 |
| 34 | Prices: | #9 (one line under the cards + [needs client input]) | was "Price:" on each card |
| 35 | The 11 open-question lines + where each appears (Prices, currency and free-tier limits · Founding-creator price and what founding creators get · Launch date and how the waitlist works · Safety answers … · Channels beyond Instagram posts and Reels … · Setup time, and where captured leads go · Consent line for the waitlist form · Contact path · Founder / company name, privacy policy and terms · Logo file (an SVG rebuild of the brief’s leaf, recoloured for this concept) · Confirm Pique is Instagram-only (the brief says post or Reel)) | #12 block | fix round 1 F3 |
| 36 | Privacy · Terms · Contact: · © (each + [needs client input]) · Pique hasn’t supplied this page yet (toast) | #12 | fix round 1 F1 |
| 37 | Change email | #11 button after joining | fix round 1 M6 |
| 38 | Enter a valid email, like you@example.com | #11, sheet | fix round 1 L3 |
| 39 | See the three open safety questions ↑ | #10 Q4 | fix round 1 F2 |
| 40 | You’re on the list · preview, not sent | #11 toast | V2 line |
| 41 | Pause demo · Play demo | hero control | fix round 1 M7 |
| 42 | FREE → DM · "FREE pls" (@dev.budget) | #5 stage (SAMPLE) | replaces "GUIDE → DM" (the #5 walk-through is FREE) |
| 43 | Email | #11, sheet field label | 6a line |
| 44 | My free guide | #2 Post tile (carousel cover, SAMPLE) | fix round 2 L1 |

SAMPLE content (labelled on screen, not facts): Ananya / `@ananya.explains` + AI portrait, her caption, all comments and handles, DM texts, link cards, toasts, counters, monogram creators, Snapshot numbers 1,248 / 1,103 / 312 / 189, "Create Flow".

## 7. What we will NOT do (HARVEST "Never take" + V1 / V2 owner rules)

| Never | Why |
|---|---|
| Lime keyword pills / lime-on-near-black / a full-bleed accent close panel | CreatorFlow owns it; close to rejected V1 (style is step 5, but no section may depend on it) |
| A cookie banner over the first phone screen; a deal or countdown bar | CF covers 46 % of the hero; Inrō's countdown is fake urgency |
| Unsourced stats, user counts, ratings, reviews, logos, "Meta partner" badges, "live in 5 minutes" | Pique has none; brand.json rule |
| Sample numbers without a SAMPLE tag | Both rivals do it |
| Logo marquee, autoplay video embed, mega footer, compare pages | No customers, 1.1 MB embeds, pre-launch |
| Tap targets under 44 px; more than one solid CTA per screen; more than one CTA wording | Rivals: 24 / 132 and 98 / 114 under 44 px; Inrō has 4 wordings |
| A hero to watch instead of use; a pinned scroll wait; a phone version that loses the feel | Owner rules V2 |
| Product below the first phone screen; render-blocking CSS; slow LCP | CF 7.7 s, Inrō 6.0 s; Pique keeps the prerendered hero |
| A before / after split into a phone rail; 2,700 px of stacked feature cards | CF and Inrō phone faults |
| Invented personas presented as real; competitor claims or phrasing | Facts law |

## 8. Owner decisions on this plan

| # | Decision | Options (recommended first) |
|---|---|---|
| 1 | Approve the section plan | Approve · change sections · change order |
| 2 | Safety section #7 while answers are missing | Keep it with visible `[needs client input]` for the preview, must be answered before launch · cut until answered (FAQ only) |
| 3 | Where "Join the waitlist" goes | One-tap sheet with the email field (fewer steps) · scroll to the final form (V2 behaviour) |
| 4 | Audience tab 4 keyword + personas | LINK reuse + monogram role-only creators · PRICE + monograms · named SAMPLE personas (new portraits cost credits, quote first) |
| 5 | Copy ledger §6 | Approve all · mark lines to change |
