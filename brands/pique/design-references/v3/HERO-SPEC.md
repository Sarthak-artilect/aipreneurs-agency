# Pique V3 — Stage 5b: hero motion + layout spec ("You comment, Pique answers")

> **Owner answers (2026-11-15):** idle autoplay = **keep cycling GUIDE → LINK → FREE while the hero is in view** (not the one-cycle default) · desktop phone = **resting tilt + ±3° on hover** · 3 audience portraits approved (~6 credits). **Spec APPROVED (2026-11-15):** owner confirmed "hero with the phone" = an HTML phone mockup inside the hero (option 1), as this spec describes. Autoplay change: cycle GUIDE → LINK → FREE continuously while the hero is ≥ 50 % in view and the tab is visible; any touch hands control to the visitor; cycling resumes after 8 s without input; pauses off-screen; reduced motion = no cycling, GUIDE end state.
>
> **Status: DRAFT, awaiting owner approval** (2026-11-15). Hero only. On approval it replaces PAGE-PLAN §1 hero layout and the §3 y-map; nothing else in the plan changes.
> Binding inputs: design system **A. New Leaf** (`DESIGN-SYSTEM-OPTIONS.md` §2, `design-options.json` id `new-leaf`), `PAGE-PLAN.md` §2b #1 + §3, owner request 2026-11-15 ("hero animation and the phone part of the screen — best of the 2, an advanced version of the 2 references"), `library/motion/MOBILE-PARITY.md`, owner memories "calm until touched" and "readable text order" (14 px minimum).
> Facts only from `source/brand.json`. Every demo item (Ananya, handles, comments, DMs, link cards, email, numbers) is **SAMPLE** and tagged on screen. The phone is built in HTML/CSS (no image). The only bitmap is Ananya's avatar (AVIF 96 = 1.4 KB, 192 = 3.0 KB).
> Evidence: `research/v3/creatorflow/shots/hero-desktop-t600…t3000.png`, `hero-phone-t8000.png`, `capture/css/*` (`ikMsg` delays, phone transforms), `AUDIT.md`; `research/v3/inro/capture/frames-desktop/load-400…6000.jpg`, `s000.jpg`, `views/home-390-0.jpg`, `AUDIT.md`.

---

## 1. Reference teardown

### 1a. What each hero does, step by step

**CreatorFlow:** an iPhone with a DM thread that plays once.

| t (s) | What happens (measured from CSS `ikUp` / `ikMsg` + shots t600 → t3000) |
|---|---|
| 0 → 0.8 | Copy column rises (`ikUp .8s`, `cubic-bezier(.16,1,.3,1)`). Phone is already there, tilted in 3D (`perspective(1000px) rotateY(-8deg) rotateX(3deg)`) |
| 0.9 | Msg 1 pops in (`ikMsg .45s`): "Commented on your reel · **GUIDE** I need this 🙏" with a reel thumbnail and a lime keyword chip |
| 1.7 | Msg 2: blue bot bubble "Hey Dana! Your free 7-day plan is here 💪" |
| 2.1 | Msg 3: link card with image, title, domain and "Open my plan" (`.5s`) |
| 3.0 | Msg 4: fan reply "Starting Monday! 😍". Thread complete at ~3.45 s |
| 3.45 → ∞ | Still. The CSS has a pointer-tilt hook (`rotateX(var(--tx)) rotateY(var(--ty))`), but nothing invites a touch |
| 390 | Centred stack; the phone mock starts **below 844 px**; the cookie banner covers 46 % of the screen and sits on the CTA (`hero-phone-t8000.png`) |

**Inrō:** a chat thread that plays by itself, with no device frame.

| t (s) | What happens (frames load-400 → load-6000, `s000`) |
|---|---|
| 0 → 2.6 | The right column is an empty black window (avatar images still loading; the LCP is a chat avatar at 6.0 s) |
| 2.6 | The first user bubble rises at the bottom: "I'm new to meditation… where should I start?" |
| ~3 → 8+ | Items append from the bottom and push the thread up under a top fade mask: system line "Added to folder · Leads", "⚡ Beginners onboarding automation triggered", blue bot reply, user "Cool, how do I join?", bot "Here's your link" + "Join 7-Day Reset" button, bot follow-up, system "Added to folder · 7-Day Reset" |
| loop | The thread restarts. The AppSumo bar loading late shifts it 40 px (CLS 0.068) |
| 390 | The thread starts at ~450 px, under 3 solid buttons, and is partly visible in the first screen (`views/home-390-0.jpg`) |

### 1b. Side by side

| | **CreatorFlow** | **Inrō** | **Pique V3 (this spec)** |
|---|---|---|---|
| Device | Tilted iPhone (static 3D) | None: a floating thread | HTML phone, slight rest tilt on desktop, hover tilt ±3° only on touch |
| Story told | comment → DM → link → fan reply | question → tags → DM → link → follow-up → tag | comment → DM with the resource → lead captured → tracked (brand.json `how_it_works` 1–3) |
| Who drives it | Nobody (watch-only, plays once) | Nobody (watch-only, loops) | **The visitor**: type or tap GUIDE / LINK / FREE; idle autoplay after 3 s hands back on touch |
| Different outcomes | One thread | One thread | **3 keywords, 3 different DMs** (freebie / link / lead capture) |
| Time to payoff | 1.7 s to the first DM (load-timed) | 2.6 s to the first bubble, ~8 s to the link | **< 1 s from the tap** to the DM bubble (first change < 100 ms) |
| Rest of the hero reacts? | No | No | **Yes**: comment rows, "DM sent" toasts and the Campaign Snapshot move in sync with the phone |
| Labelled as sample? | No | No | Every frame carries SAMPLE |
| Phone 390 | Mock below the fold, banner over the CTA | Partly visible, under 3 CTAs | Cropped phone top **inside** the first screen (310–542 px), CTA at 636 px |
| Tech | CSS keyframes + IO, jQuery; LCP 7.7 s | Webflow IX2 + GSAP bundle; LCP 6.0 s | Prerendered HTML + GSAP (already on the page); H1 is the LCP |
| **Good** | Native-looking thread; keyword chip inside the comment; link card; calm timing; one tilt pose | System lines ("automation triggered", "Added to folder") make the invisible automation visible; endless thread feels alive | Takes both: CF's device + link card, Inrō's system lines as **brand.json features** ("✓ Lead captured") |
| **Weak** | Watch-only, plays before the visitor looks; product below the phone fold; unlabelled sample | Watch-only, slow, empty for 2.6 s, slogan H1, layout shift, no device so it reads as a chat widget | Risks in §10 (Instagram look-alike, 390 height, busyness) |

---

## 2. The concept in 3 lines

1. **You comment, Pique answers.** The visitor is the commenter: the keyword they type or tap posts under Ananya's SAMPLE Reel on a live HTML phone.
2. **In under 1 second the whole hero answers, in one left-to-right wave.** Matching comments grow spearmint bars, "DM sent" toasts land, and the phone pushes into the DM, where Ananya's auto-DM arrives with that keyword's own resource.
3. **Then it is counted.** The Campaign Snapshot ticks the row that keyword moved (DMs sent, leads, link clicks). Then everything rests until the next touch.

Direction of travel, always: **field → comment rows → phone → Snapshot** (input → engage → capture → convert). Nothing moves against it, and nothing moves at rest.

---

## 3. Desktop layout (1440 × 900; container 1280, 12 cols × 77 px, gap 32)

| Zone | Cols / x (px) | y (px) | Content |
|---|---|---|---|
| Header | full, 0–72 | 0–72 | Leaf + Pique · 5 anchors · ● Coming soon · **Join the waitlist** |
| **A. Copy** | 1–5 · 80–584 | 132–716 | Eyebrow (mono 15, 132–152) · H1 76/1.0, 3 lines (168–396) · subhead 18/1.55, 3 lines (420–504) · label "Comment a keyword · Example" (536–556) · field 280 × 52 + chips GUIDE / LINK / FREE 44 px (564–616) · **Join the waitlist** 52 px (644–696) · "Freemium entry · See how it works ↓" (708–732) |
| **B. Outside column** | 6–8 · 621–917 (296 w) | 132–780 | B1 **Snapshot card** (132–282): "Campaign Snapshot · Last 7 days" + SAMPLE, 2 × 2 numbers (mono, tabular) 1,248 / 1,103 / 312 / 189 · B2 **comment window** (298–618, mist, 22 px radius): title "Comments on this Reel · SAMPLE", 5 rows × 56 px + "+31 more" footer (pool rows 5–9; the phone sheet shows rows 1–4) · B3 **toast slot** (634–780, reserved): ghost "DMs land here", 3 pine toasts × 40 px, "+n more", "Replied to k of n · SAMPLE" |
| **C. Phone** | 9–12 · 954–1360 | 120–780 | Device 320 × 660 at x 1000–1320 (radius 48, 10 px pine bezel `#0C2A20`, island 96 × 28, shadow `raised`). Screen 300 × 640 holds 2 screens side by side (Reel, DM), clipped |

**Phone screen: Reel state (rest).** Status strip 44 ("9:41", island) · header 48: avatar 32 + `@ananya.explains` (mono 14) + SAMPLE tag · Reel frame 220: a CSS mist → `#DDF8EA` panel with the caption set large in Funnel Display ("Comment **GUIDE** and I'll DM you my free guide.", the mark on GUIDE) + 3 inline-SVG rail icons, **no counts** (counts would be invented) · comment sheet 280: "Comments", 4 rows × 52 (pool rows 1–4) · composer 48: avatar dot + "Add a comment…" (the mirror of the real field) + send arrow.

**Phone screen: DM state.** Header 48: "‹" back (44 px tap target) + avatar + `ananya.explains` + SAMPLE · context card "Replying to your comment · **GUIDE**" (mono keyword in a sprout mark) · thread (typing dots → incoming bubble mist/ink 16 px → resource card or reply → system chip) · disabled composer "Message…".

**Breakpoints.** ≥ 1280: three zones as above. 1024–1279: A = cols 1–6; B narrows to 240 px (4 rows, Snapshot 2 × 2 at 14 px); phone 300 × 620. 768–1023: A full width on top; B + C side by side below (B 300, phone 300 × 620). Short desktop screens (< 860 tall): phone height `min(660px, 100svh - 200px)`, width = height / 2.06; comment window shows 4 rows. < 768: §6.

**Rest pose (desktop only):** phone `perspective(1400px) rotateY(-6deg) rotateX(2deg)`, the face turned toward the copy. Static. It moves only under the pointer (§5g).

**Layering:** no text over text. The comment window and the phone never overlap (28 px gutter). Toasts live in their reserved slot (`toastStack`, never `position: fixed`).

---

## 4. Per-keyword content (SAMPLE; DM lines from PAGE-PLAN #4 recipes; new lines marked LEDGER)

| Keyword | brand.json feature shown | Ananya's DM | Then | System chip (in the thread) | Snapshot change |
|---|---|---|---|---|---|
| **GUIDE** | "Freebie / link delivery" | "Here's the free guide you asked for. Tap below to grab it." | Resource card "Free guide · your link here" + "Open" (44 px) | "✓ Guide sent" (LEDGER) | Comments Triggered +20, DMs Sent +20 (19 pool matches + you) |
| **LINK** | "Keyword triggers" | "Here's the link you asked for." | Link card "Your link here" + "Open" | "✓ Link sent" (plan ledger #16) | Comments +8, DMs +8 (7 + you). **Link Clicks +1 only when the visitor taps "Open"** |
| **FREE** | "Lead capture" | "Where should I send it? Reply with your email." | Your reply bubble (right, ink, white text): `you@example.com` (reserved domain, SAMPLE) | "✓ Lead captured" (plan ledger #16) | Comments +8, DMs +8, **Leads Captured +1** |

- Not shown: follow-gate (no brand.json feature) and any "email sequence" or CRM step. Opening a card never leaves the page (`href="#"`, preview), and it fires `data-track="demo_link_tap"`.
- **Snapshot rule:** it always starts from the brief numbers (1,248 / 1,103 / 312 / 189) and every match recomputes from that base, so numbers never creep upward across re-triggers. Each changed cell gets a fern "+n" delta in mono 14 px.
- **Matching rule (new in V3):** only the 3 keywords trigger. Other words that appear in comments ("pls", "link?" stays LINK) get the resting pre-mark but no DM, which is honest to "Keyword triggers".

---

## 5. Timelines (desktop ≥ 1024)

Tokens: **grow** = `cubic-bezier(.22,1,.36,1)` (GSAP `power4.out`); **state 180 ms · row/toast 320 ms · entry 600 ms**; wave ≤ 280 ms at 40 ms stagger. Nothing overshoots.

### 5a. Load / intro

| t (ms) | Element | Change | Duration · easing |
|---|---|---|---|
| 0 (HTML) | Whole hero | Prerendered: H1, subhead, field, chips, CTA, Snapshot base numbers, 5 unmatched rows, phone on the Reel. H1 and subhead are never animated (LCP) | — |
| 0 (HTML) | Phone | Painted in its start pose by CSS under `html.js`: `translateY(20px) rotateX(8deg) rotateY(-10deg)` (no opacity 0) | — |
| fonts ready, cap 800 | Phone | → rest pose `translateY(0) rotateX(2deg) rotateY(-6deg)` | 600 · grow |
| +80 / +120 / +160 | Snapshot card, comment window, toast ghost | `translateY(8px) → 0` (opacity stays 1) | 600 · grow |
| ~800 | Everything | **Rest.** No drift, no marquee, no idle shimmer | — |

### 5b. Idle autoplay (hero ≥ 50 % in view, no pointer / key / focus inside the hero)

| t (ms after load) | Element | Change | Duration · easing |
|---|---|---|---|
| 3,000 | GUIDE chip | 1.5 px sprout outline grows around it (`clip-path` inset 50 % → 0), no scale | 420 · grow |
| 3,420 → 4,020 | Field + phone composer | Types G-U-I-D-E without focus (no keyboard), 120 ms per letter; the composer mirrors each letter with a caret; prefix pre-marks build up (5d) | 120 / letter |
| 4,140 | — | Match fires (120 ms debounce) → **5c at t = 0** | — |
| ~5,840 | Hero | Rest on the GUIDE frame | — |
| +6,000 idle | LINK, then FREE | Only if still untouched and in view: erase at 50 ms per letter, the 5f re-trigger, type the next word, play 5c. **One cycle, GUIDE → LINK → FREE, then rest for good** (owner decision 1) | as 5c |
| any touch | All autoplay | Cancelled for this load. Leaving view mid-run jumps to that keyword's end frame | — |

### 5c. Visitor taps GUIDE (LINK / FREE are the same until 1,000 ms; endings per §4)

| t (ms) | Element | Change | Duration · easing |
|---|---|---|---|
| 0 | GUIDE chip | `aria-pressed`, sprout fill grows from the left behind the ink label, "✓" prefix | 180 · grow |
| 0 | Field, composer | Field = GUIDE; the phone composer shows "GUIDE", send arrow turns fern | instant |
| 40 | Phone sheet | **Your comment posts**: row "@you · GUIDE" inserted at the top (height 0 → 52 via FLIP, rows below shift), composer clears to "Add a comment…" | 180 · grow |
| 60 | Outside rows (no match) | Text to ink-soft, opacity .55 | 180 · grow |
| 60 → 340 | Outside rows (match) | 4 px sprout bar `scaleX 0 → 1` from the left edge; keyword word gets the sprout mark; tint `#DDF8EA` (`markWave`, axis y) | 180 each, wave 280 |
| 100 → 380 | Phone sheet rows (match, incl. yours) | Same wave inside the phone | 180 each, wave 280 |
| 220 → 500 | "✓ DM sent" pills | Fade up 4 px, 40 ms after each bar | 180 · grow |
| 340 → 940 | Toasts | 3 matched outside rows fly to the toast slot (`toastStack` flight 420 ms, 90 ms stagger); they land at 760 / 850 / 940, and "Replied to k of n" ticks on each landing; the rest tick at 40 ms | 420 · grow |
| 360 | Phone | Notification banner drops inside the screen top: avatar + "ananya.explains · Here's the free guide you…" | 280 · grow |
| 600 | Phone screens | Push: Reel `x 0 → -28%`, opacity → .4; DM `x 100% → 0`; banner fades | 320 · grow (banner 120) |
| 640 → 820 | DM thread | Context card shown; 3 typing dots, one wave | 180 |
| **820** | **DM bubble** | **Grows from bottom-left** (`scale .94 → 1`, opacity 0 → 1). **Payoff: comment posted, rows lit, 1st toast landed, DM visible, all < 1 s** | 180 · grow |
| 1,000 | Resource card (GUIDE / LINK) or your email reply (FREE) | Rises 8 px (card) or grows from bottom-right (reply) | 240 · grow |
| 1,240 | System chip | Centred "✓ Guide sent" (sprout bg, ink text, mono 14) + feature name under it in ink-soft | 180 · grow |
| 1,300 | Snapshot | Changed cells count up from base (+20 / +20; FREE adds Leads +1 at 1,400); "+n" deltas fade in | 400 · grow |
| ~1,700 | Hero | **Rest.** Phone stays on the DM until a visitor action | — |

### 5d. Typing (real keystrokes)

| Trigger | Element | Change | Duration |
|---|---|---|---|
| Each keystroke | Field + phone composer | Letter mirrored in the same frame (< 16 ms) | instant |
| Prefix of a keyword or comment word | Rows (outside + phone) | Resting pre-mark (sprout `scaleX .12`); a chip whose keyword starts with the prefix gets a dashed sprout outline (hint) | 180 |
| Full keyword (case and punctuation ignored) | — | 120 ms debounce → 5c t = 0 | — |
| Field focused | Autoplay | Cancelled; the field text is selected (V2 behaviour) | — |
| Field cleared | Hero | Full retract (5f without the replay); phone pops back to the Reel | 240 |

### 5e. No match

| Trigger | Element | Change | Duration |
|---|---|---|---|
| No prefix match (e.g. "HELLO") after a 400 ms pause | Helper (`aria-live`) | "No trigger: try GUIDE, LINK or FREE" (LEDGER, extends plan #6) fades up | 180 |
| Word that is in comments but not a keyword ("pls") | Rows | Pre-marks only; same helper | 180 |
| Enter / Go with no match | Phone sheet | Your comment posts as a **plain grey row** "@you · hello" with the line "No keyword · no DM" (LEDGER). No bar, no toast, phone stays on the Reel. This teaches that only trigger words get a DM | 180 |

### 5f. Re-trigger (new keyword while another is shown or still playing)

| t (ms) | Element | Change | Duration |
|---|---|---|---|
| 0 | Pending timers | Token bump cancels every queued beat (V2 `token` pattern) | — |
| 0 | Old chip, bars, pills | Unpress; bars retract (`transform-origin` flips right); pills fade | 180 |
| 0 | Toasts | `stack.clear()` | 200 |
| 0 | Phone | DM `x 0 → 100%`, Reel back to `0`, opacity 1 | 240 · grow |
| 0 | Snapshot | Counts back to the base numbers | 240 |
| 180 | — | New keyword's 5c starts at t = 0. The chip changes at 0 ms; DM payoff ≤ 1,000 ms after the tap | — |
| Same chip again | — | Replay: same sequence (a fresh "@you" comment posts) | — |
| "‹" in the DM header | Phone | Back to the Reel (lit rows stay lit) | 240 |

### 5g. After payoff (rest) and hover

| State | Behaviour |
|---|---|
| Rest | Nothing moves: no idle loop, no breathing, no cursor blink (the caret shows only while the field has focus or autoplay is typing) |
| Hover over the stage (desktop, `(hover: hover) and (pointer: fine)`, ≥ 1024, no reduced motion) | Phone tilts toward the pointer ±3° around the rest pose (`gsap.quickTo`, 600 ms `power3.out`). The outside column moves ±6 px the opposite way (depth). Pointer leaves → back to rest, 600 ms |
| Hover chip / card "Open" / "‹" | Border to ink, mist fill, 180 ms. Press: `scale .97`, 120 ms |
| Scroll exit (unpinned, scrubbed 0.4) | Phone `y 0 → -40px`, outside column `y 0 → -16px` from hero top-top to bottom-top. Optional, ~0.3 KB |
| Hero < 10 % in view or tab hidden | All timers paused; no work |

---

## 6. Phone (< 768): same story, same payoff frame

**Translation:** the 3 desktop zones fold into one **cropped phone top** that *replaces the comment window* (its sheet is the comment window; its header carries the sent count; the banner and DM play inside it). The real field sits under it and mirrors into its composer. Toast flights become in-phone row pills plus the "✓ n sent" count; the Snapshot becomes a 1-line strip that peeks under the safe line. No tilt, no hover, no pin.

### 6a. y-map at 390 × 844 (replaces PAGE-PLAN §3)

| # | Element | y (px) | H | Must |
|---|---|---|---|---|
| 1 | Header: leaf + Pique, ● Coming soon, menu (no solid CTA) | 0–56 | 56 | |
| 2 | Eyebrow "Coming soon · Instagram comment-to-DM for creators" (mono 14) | 68–88 | 20 | Category in live text |
| 3 | H1 40 / 1.0, 3 lines | 96–216 | 120 | LCP, prerendered, never animated |
| 4 | Subhead 16 / 1.5, 3 lines (verbatim) | 226–298 | 72 | Names "creators" |
| 5 | **Phone crop** (358 w): bezel 8 + status/island 24 + header 44 (avatar 28, `@ananya.explains`, SAMPLE / caption 1 line) + **3 comment rows × 40** + composer 36 (mirror + "✓ n sent") | **310–542** | 232 | The product, working, in the first screen. Bottom edge cut flat with a 12 px fade (the phone continues "in the hand") |
| 6 | Label "Comment a keyword · Example" (mono 14) | 552–570 | 18 | Chips labelled Example |
| 7 | **One row:** field 145 w × 48 ("Type the word", 16 px) + chips GUIDE 69 · LINK 60 · FREE 60 (48 h, 8 gaps) | 576–624 | 48 | Chips are the main path (no keyboard) |
| 8 | **Join the waitlist** (full width, 52) | **636–688** | 52 | The only solid button; **above 844 and above 730** |
| 9 | "Freemium entry · See how it works ↓" (44 px tap area 698–742) | 698–722 | 24 | Cost shape + secondary action |
| — | Safe line (iOS Safari bottom bar) | 730 | | Everything needed is above it |
| 10 | Snapshot strip "Snapshot · SAMPLE  1,248 · 1,103 · 312 · 189" (mono 14, 4 cells, labels under) | 744–796 | 52 | Bonus: peeks on 844, ticks during the payoff, fully visible on first scroll |

Field focus (keyboard): the field widens over the chip row (`clip-path` reveal 180 ms, chips fade 120), and V2's `keyboardFit()` scrolls so the field sits just above the keyboard with the phone's composer and its rows straight above it, so the visitor sees their comment mirror as they type. On blur the chips return.
Short phones (`max-height: 740px`, e.g. iPhone SE): the phone crop shows 2 rows (−40 px), so the CTA sits at 596–648.

### 6b. 390 timeline

| t (ms) | Element | Change | Duration · easing |
|---|---|---|---|
| load | Phone crop | `translateY(12px) → 0` (half the desktop travel, no tilt) | 600 · grow |
| 3,000 idle | GUIDE chip, field | Outline grows, then autotypes GUIDE (120 ms per letter), **no focus, no keyboard**; the composer mirrors it | 420 + 600 |
| tap 0 | Chip | Sprout fill | 180 |
| 40 | Phone sheet | "@you · GUIDE" posts at the top (row 0 → 40 px; the 3rd row slides under the composer, clipped) | 180 |
| 100 → 380 | Matching rows in the phone | Sprout bars + "✓ DM sent" pills (the toast job, in place) | 180 each, wave 280 |
| 300 | Composer | "✓ 20 sent · SAMPLE" counts up on the right | 400 |
| 340 | Phone | Banner drops over the header | 240 |
| 540 | Phone | Push to DM | 280 |
| 580 → 740 | Thread | Typing dots | 160 |
| **740** | **DM bubble** | **Grows in: same payoff frame as desktop, < 1 s** | 180 |
| 920 | Card / your email reply | Rises | 240 |
| 1,160 | System chip + Snapshot strip | "✓ Guide sent"; strip cells count up (+n) | 180 / 400 |
| ~1,500 | Hero | Rest. "‹ Reel" (44 px) or any chip returns to the Reel (240) | — |

Parity check: same beats (post → light → DM → resource → counted), same end frame, < 1 s on both, autoplay on both, no hover-only content (tilt is decoration only), no pin, 0 px overflow, pixel motion ≥ 60 % of desktop (phone crop + rows + strip move during every beat).

---

## 7. Reduced motion / Save-Data (`html.rm`, from markup, no JS needed)

| Element | End frame |
|---|---|
| Field, chips | "GUIDE" in the field; GUIDE chip pressed |
| Rows (outside + phone sheet) | GUIDE matches lit (bar, mark, "✓ DM sent"); others ink-soft; "@you · GUIDE" posted |
| Toasts | 3 toasts in place + "+n more"; "Replied to 20 of 20 · SAMPLE" |
| Phone | **DM screen** (it tells the whole story alone: context card "Replying to your comment · GUIDE" → bubble → resource card → "✓ Guide sent") |
| Snapshot | 1,268 / 1,123 / 312 / 189 with the "+20" deltas |
| Interaction | Still fully operable: taps swap state instantly (no slides, no flights, no count-ups, no tilt, no autoplay) |
| Phone 390 | The same, inside the crop (DM screen; composer "✓ 20 sent") |

---

## 8. Tech

| Need | Reuse (V2 `lib/motion.js`, `lib/comment.js`, `lib/brand.js`) | New |
|---|---|---|
| Row bars, marks, wave | `markWave` (+ base.css `.mark` band, recoloured to sprout), `comment()`, `words`, `markWords` | Row bar = inset 4 px sprout `::before` with `scaleX` (CSS) |
| Toasts + flights | `toastStack` (expand on desktop, max 3) | — |
| Idle typing | `autoType` | `erase` and sequence support (below) |
| Persona, pool, keywords | `PERSONA`, `avatar()`, `DEMO.comments` (40), `DEMO.chips`, `brand.snapshot`, `formatNumber` | `DEMO.dms` per keyword (§4); move `DEMO.keyword` logic to a `KEYWORDS` map |
| Breakpoints | `mm`, `PHONE_MQ`, `PIN_MQ`, `prefersReduced`, `isPhone`, V2 `keyboardFit`, `token` / `later` cancel pattern | — |
| Recipes → hero | — | Export `setKeyword(kw, { source })` (PAGE-PLAN #4) |

**NEW HELPERS** (generic; propose to the engine starter at stage 9):

```js
// Device / app screen stack: pushes between named screens with transforms only. Reduced motion: instant swap.
screenStack(root, { duration = 0.32, back = 0.24, ease = 'power4.out', parallax = 0.28 })
  → { go(id, { dir = 1, instant = false }) : Promise<void>, current: string }

// Plays a chat thread: steps = [{ dots: 180 }, { el, from: 'in'|'out' }, { el, rise: 8 }, { el, chip: true }].
// Cancellable via signal (AbortController); reduced motion: every step shown at once.
chatPlay(listEl, steps, { signal, scale = 1 }) → Promise<void>

// Number tick, tabular, no layout shift. Reduced motion: final value.
tickTo(el, to, { from, duration = 0.4, format = formatNumber }) → tween

// Pointer tilt for one stage (desktop, fine pointer only; never on touch). Returns cleanup.
hoverTilt(stage, { target, rest = { rx: 2, ry: -6 }, max = 3, layers = [{ el, x: -6 }], duration = 0.6 })

// autoType extension (backwards compatible): words played in order with idle gaps, erasing in between.
autoType(input, ['GUIDE', 'LINK', 'FREE'], { idle: 3000, gap: 6000, perChar: 0.12, erasePerChar: 0.05, onType, onStart })
```

Section: `sections/hero-demo/` (replaces `hero-wall`); `ssr: true`; one DM screen template filled per keyword (not 3 prebuilt). Events: `demo_keyword {kw, source: chip|typed|auto|recipe}`, `demo_nomatch`, `demo_link_tap {kw}`, `demo_back`, `cta_waitlist_hero`.
Fix carried from V2: `.cmt__ok` is 11 px → 14 px (readable-text rule).

---

## 9. Budget (phone, 4G, CPU 4×)

| Measure | Budget |
|---|---|
| Hero JS (gzipped, beyond GSAP + ScrollTrigger already on the page) | ≤ 9 KB section + ≤ 2.5 KB new helpers. Page animation JS ≤ 25 KB (MOBILE-PARITY §2) |
| Images | Avatar only: AVIF 96 (1.4 KB) / 192 (3.0 KB), ≤ 8 KB. Reel frame = CSS gradient + type; icons inline SVG (< 2 KB). **No video, no WebGL, no canvas, no Lottie** |
| Fonts | 47 KB (Funnel Display 17 preloaded, Funnel Sans 16, Fragment Mono 14), self-hosted woff2, `swap` + `size-adjust` fallbacks |
| LCP | H1, prerendered, never animated or hidden. Target ≤ 2.0 s mobile (rivals 7.7 s / 6.0 s), Lighthouse mobile ≥ 90 |
| CLS | ≤ 0.02: fixed-aspect phone box, reserved toast slot, tabular numerals, visitor row inserted inside a fixed-height sheet |
| INP | ≤ 100 ms: precomputed word sets, one read pass then writes, chip fill in the same frame |
| Frames | ≤ 10 % over 50 ms during the payoff and while scrolling; `transform` / `opacity` / `clip-path` only |
| DOM | Hero ≤ 450 nodes |
| Off-screen | Paused below 10 % in view or when the tab is hidden |
| Gate | `motion-parity.js pique` PASS; `cro-probe` confirms the §6a y-map (CTA bottom ≤ 700 at 390 × 844) |

---

## 10. Risks

| # | Risk | Mitigation |
|---|---|---|
| 1 | **Instagram look-alike** (trademark, "is this Instagram?") | Neutral app chrome in the New Leaf palette: no IG logo, gradient, glyphs or fonts; the word "Reel" only as a label; SAMPLE on every screen; footer note "Concept UI, not Instagram" (LEDGER) |
| 2 | **Busy hero**: 4 things react | One direction of travel, staggered beats, a single accent (sprout = matched / sent), and full rest after 1.7 s. The critic scores "calm at rest" on the 4K and MacBook shots |
| 3 | **390 height**: only 3 comment rows; Snapshot below the safe line; SE-class screens | 2-row variant under 740 px tall; CTA ≤ 700 is gated by `cro-probe`; Snapshot is a bonus there, not a must |
| 4 | **Narrow phone field** (145 px) | It widens on focus over the chip row; chips are the main phone path anyway |
| 5 | **Synthetic visitor actions** ("@you" comment, FREE email reply) read as claims | Tagged SAMPLE; email on the reserved `example.com`; nothing is sent or stored (preview note) |
| 6 | **Autoplay cycle vs "calm until touched"** | One cycle maximum, only while in view and untouched, then rest for good (owner decision 1) |
| 7 | Low-end phones and flight clones | No flights on the phone (pills in place); desktop flights are capped at 3 |
| 8 | Hover tilt reads gimmicky on a 4K / 30 Hz monitor | ±3° maximum, 600 ms smoothing, off for touch; owner decision 2 can switch it off |

---

## 11. Owner decisions

| # | Decision | Options (recommended first) |
|---|---|---|
| 1 | Idle autoplay | **A. One cycle GUIDE → LINK → FREE (6 s apart), then rest for good** · B. GUIDE once, then rest (V2) · C. Keep cycling while in view and untouched |
| 2 | Desktop phone pose | **A. Slight static tilt + ±3° tilt only on hover** · B. Static tilt, no hover · C. Flat phone |
| 3 | Phone 390: where the Snapshot lives | **A. 1-line strip under the CTA line (peeks at 744)** · B. A 3rd phone screen after the DM (adds ~600 ms) · C. Desktop only |

New copy lines for the ledger (owner to confirm): "Comment a keyword · Example" · "Comments on this Reel" · "Replying to your comment" · "✓ Guide sent" · "No keyword · no DM" · "No trigger: try GUIDE, LINK or FREE" · "Concept UI, not Instagram" · `you@example.com` · "Your link here".

---

## 12. Sketches

**Desktop 1440 (after GUIDE, payoff frame)**

```
+--------------------------------------------------------------------------------------------------+
| (leaf) Pique   How it works  Use cases  Who it's for  Plans  FAQ     ● Coming soon  [Join the waitlist] |
+--------------------------------------------------------------------------------------------------+
| COMING SOON · INSTAGRAM COMMENT-TO-DM  | CAMPAIGN SNAPSHOT · 7 DAYS  [SAMPLE] |   .-----------------.  |
|                                        | Comments  1,268 +20  DMs  1,123 +20  |  /  ▬▬ (island)  9:41\ |
| Turn audience                          | Leads       312      Clicks    189   |  | ‹ (A) ananya  SAMPLE| |
| interest into                          +--------------------------------------+  | Replying to your    | |
| growth.                                | COMMENTS ON THIS REEL  [SAMPLE]      |  | comment · [GUIDE]   | |
|                                        |▌@kavya_m   need the GUIDE  ✓ DM sent |  | (Here's the free    | |
| Pique helps creators turn comments,    |  @kunal_v   wow                      |  |  guide you asked..) | |
| DMs, and engagement into leads, ...    |▌@ishaan    FREE GUIDE pls ✓ DM sent  |  | [ Free guide      ] | |
|                                        |  @tanvi    drop the link             |  | [ your link · Open] | |
| COMMENT A KEYWORD · EXAMPLE            |▌@rahul     GUIDE          ✓ DM sent  |  |   ✓ Guide sent      | |
| [Aa GUIDE        ] [✓GUIDE][LINK][FREE]| +31 more                             |  | Message…            | |
|                                        +--------------------------------------+  \_____________________/ |
| [ Join the waitlist ]                  | ■ DM sent · @rahul.invests  SAMPLE   |      (tilt -6°, rest)    |
| Freemium entry · See how it works ↓    | ■ DM sent · @ishaan.sips             |                          |
|                                        | ■ DM sent · @kavya_m   +16 more      |                          |
|                                        | Replied to 20 of 20 · SAMPLE         |                          |
+--------------------------------------------------------------------------------------------------+
   A. copy (cols 1-5)                      B. outside column (6-8)                  C. phone 320x660 (9-12)
   flow:  field  ──►  rows light  ──►  toasts land  ──►  phone: post → banner → DM  ──►  Snapshot ticks
```

**Phone 390 × 844 (rest, before the tap) and the phone crop after GUIDE**

```
  0 ┌────────────────────────────────────┐
    │ (leaf) Pique     ● Coming soon   ☰ │                 phone crop after GUIDE (740 ms)
 68 │ COMING SOON · IG COMMENT-TO-DM     │               ╭───────── ▬▬ ─────────╮
 96 │ Turn audience                      │               │ ‹ (A) ananya  SAMPLE │
    │ interest into                      │               │ Replying to · [GUIDE]│
    │ growth.                            │               │ (Here's the free     │
226 │ Pique helps creators turn          │               │  guide you asked…)   │
    │ comments, DMs, and engagement      │               │ [Free guide · Open]  │
    │ into leads, conversations, ...     │               │ Message…   ✓ 20 sent │
310 │ ╭─────────── ▬▬ ───────────╮       │               ╰┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄╯
    │ │ (A) @ananya.explains SAMPLE│     │
    │ │ Comment GUIDE and I'll DM… │     │
    │ │ @riya.saves   GUIDE 🙏     │     │
    │ │ @arjun.k      link?        │     │
    │ │ @kabir.reads  guide pls    │     │
    │ │ Add a comment…          ➤  │     │
542 │ ╰┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄╯     │
552 │ COMMENT A KEYWORD · EXAMPLE        │
576 │ [Aa Type the w][GUIDE][LINK][FREE] │
636 │ [        Join the waitlist       ] │
698 │ Freemium entry · See how it works ↓│
730 │ - - - - - - safe line - - - - - - -│
744 │ SNAPSHOT·SAMPLE 1,248 1,103 312 189│
844 └────────────────────────────────────┘
```
