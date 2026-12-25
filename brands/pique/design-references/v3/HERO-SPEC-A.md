# Pique V3 hero: amendment A, "Narrated story"

> **BUILT + OWNER-APPROVED 2026-11-16** (blind one-sentence test passed 6/6 over 3 rounds). **APPROVED 2026-11-15** (owner picked option A after `audit/v3-hero-clarity/AUDIT.md`). This file **overrides** `HERO-SPEC.md` wherever they differ; everything not named here stays as built in 6a (New Leaf tokens and fonts, header, prerendered H1, waitlist sheet, tilt on hover, autoplay rules, reduced motion, budgets).
> Problem being fixed (owner, first viewing): "I'm not able to understand anything from the animation: the phone, the left and the centre one."
> **Pass test:** a reviewer who has never seen Pique watches one autoplay cycle (frames only) and writes, unprompted, the sentence: *someone comments a word on the creator's Reel → Pique automatically DMs them what they asked for → the creator gets the lead / sees it counted.*

## 1. Principles (each maps to an audit finding)
| # | Rule | Fixes |
|---|---|---|
| P1 | **One story, read left to right:** copy → viewer's phone (steps ① ②) → creator's dashboard (step ③). | 2, 3 |
| P2 | **Every screen says whose it is**, in a label outside the screen: "Your viewer's phone" and "Your Pique dashboard", each with one "Sample" tag. These two tags replace all the other SAMPLE tags in the hero. | 2, 8 |
| P3 | **A narrator:** a 3-step bar above the two screens names the step that is playing, using brand.json `how_it_works` titles. | 1, 3 |
| P4 | **One place moves at a time.** The screen not in the current step dims to 45 % opacity (320 ms, grow easing); the step's screen is at 100 %. Nothing else in the hero moves. | 3 |
| P5 | **The same people in both screens.** The phone's comments and the dashboard's comment list show the same SAMPLE handles; the new comment appears on the phone first (①), then in the dashboard (③). | 2 |
| P6 | **One place to comment.** The phone's own comment box is the text input. The chips sit right under the phone. No second field, no typing shown twice. | 3, 4 |
| P7 | **Visitor words only.** No feature names under chips, no "+31 more", no "Replied to k of n", no "✓ n sent · SAMPLE", no dashed "DMs land here" slot, no toast stack. | 6, 7, 8, 9 |
| P8 | **One viewer, +1.** The story is one comment → one DM → one count. No bulk "+20". | 3 |
| P9 | **Readable rhythm:** autoplay holds each step long enough to read (story tempo); a visitor's tap gets a fast answer (quick tempo); both play the same steps in the same order. | 5 |

## 2. Desktop layout (≥ 1280; 1440 × 900 reference)
| Zone | Where | Content |
|---|---|---|
| Copy | cols 1–5 | Eyebrow · H1 · subhead (all unchanged) · **Join the waitlist** · "Freemium entry · See how it works ↓". The "Comment a keyword · Example" label, field and chips **leave this column**. Vertically centred against the demo. |
| Step bar | over cols 6–12, top of the demo | 3 steps in a row (see §4), the first two sit over the phone, the third over the dashboard. Height ≤ 56. |
| **Phone** (middle) | cols 6–9 | Label "Your viewer's phone · Sample" above. The HTML phone (width ~300–320, height so that label + phone + chips fit; see fit rule). Resting tilt turned toward the dashboard, hover tilt ±3° unchanged. **Directly under it:** "Try it as a viewer" (mono 14) + chips GUIDE / LINK / FREE (44 px tall). |
| **Dashboard** (right) | cols 10–12 | Label "Your Pique dashboard · Sample" above. One card: panel title = brand.json `ui_mock.panel` ("Campaign Snapshot · Last 7 days"), the 4 `ui_mock.rows` (labels as given), then a divider and "Comments on this Reel" with **3 rows**, same handles as the phone (§5). No other cards. |
| Fit rule | | Step bar top to chip-row bottom fits inside a 1440 × 900 viewport (header included) with ≥ 24 px to spare; at 1280 × 800 too. Phone shrinks before anything is cut. |

1024–1279: same three columns, narrower (copy 5 / phone 4 / dashboard 3 of 12). 768–1023: copy full width on top; step bar, phone and dashboard below, side by side.

## 3. Phone layout (< 768; 390 × 844 reference)
Order and y-targets (builder may tune ±8 px; hard limits in **bold**):
1. Header 0–56 · eyebrow · H1 · subhead (unchanged).
2. **Step caption line** (new) directly above the phone crop: 3 small dots + the current step's line, e.g. "① A viewer comments GUIDE". 16 px, one line at 390, never wraps (shorter lines are listed in §4).
3. **Phone crop**: header shows avatar + `@ananya.explains` and the **full Reel caption** "Comment GUIDE and I'll DM you my free guide." on up to 2 lines, **never truncated**. 2–3 comment rows, then the phone's comment box (the input). The label "Your viewer's phone · Sample" sits as a small line on the crop's top edge or in the caption row.
4. "Try it as a viewer" + chips row (3 chips, 48 px).
5. **Join the waitlist: bottom ≤ 730** at 390 × 844. "Freemium entry · See how it works ↓" below it.
6. **Step ③ on phone:** a compact dashboard card ("Your Pique dashboard · Sample" + the one row that changes, e.g. "DMs Sent 1,103 → 1,104") slides up **over the bottom of the phone crop** (inside the crop's box, no layout shift), holds through the rest, slides away when the next cycle starts. The old Snapshot strip under the CTA is **removed** from the hero.
Short phones (≤ 740 tall): the crop drops to 2 comment rows; the step-③ card must still be fully readable; the DM bubble's first line must not sit under the top fade.

## 4. Step bar copy (lines are LEDGER, SAMPLE context)
**Current (round 3):** hero step titles are plain words, ① Comment ② Auto-DM ③ Result (LEDGER); brand.json `how_it_works` titles Engage / Capture / Convert stay for the later How-it-works section ("Capture" made a reviewer expect Leads Captured to move on GUIDE).

| | ① Comment | ② Auto-DM | ③ Result |
|---|---|---|---|
| GUIDE | A viewer comments GUIDE | Pique DMs them the free guide | You see their click |
| LINK | A viewer comments LINK | Pique DMs them your link | You see their click |
| FREE | A viewer comments FREE | Pique asks for their email | You get a new lead |
| Visitor tapped / typed | "You comment GUIDE" (etc.) | same as above | same as above |
| No keyword ("hello") | You comment "hello" | No keyword, so no DM | Try GUIDE, LINK or FREE |

History of the ③ column: as approved "You see it in your dashboard" / "The click is counted" / "A new lead is captured"; your edit after build: LINK "You see it in your dashboard"; round 2 (F5) "You see the open counted" / "You see the click counted" / "You get a new lead"; round 3 (R1) as in the table. The viewer taps "Open" at the end of ② (GUIDE / LINK, both tempos), after "✓ … sent by Pique", so ③ shows a conversion.

States: upcoming = outline, mono number; active = spearmint fill + ink text; done = ink check. A 2 px progress line under the bar fills between steps. Phone caption line (§3.2) uses the same lines; if a line is too long at 390, use the short form: "① Viewer comments GUIDE" / "② Pique DMs the guide" / "③ Counted in your dashboard" (and the LINK / FREE equivalents).

## 5. Content changes
- **Shared handles (P5):** the phone's Reel comments and the dashboard's 3 rows are the same people, e.g. `@riya.saves` "GUIDE 🙏" (✓ DM sent), `@arjun.k` "link?" (✓ DM sent, LINK), `@kabir.reads` "so useful" (no keyword: plain, "No keyword" in soft text). Builder may pick from the existing pool; no new invented handles needed except the autoplay viewer (below).
- **Who comments:** autoplay posts as one SAMPLE viewer (pick a handle not used anywhere else in the hero, record it in the ledger); a visitor's tap or typing posts as **@you**, and the step-① line switches to "You comment …".
- **Reel caption** keeps the keyword mark; at the start of each cycle the mark moves to the current keyword's word ("Comment GUIDE…", "Comment LINK…", "Comment FREE…"); the DM lines stay as in `HERO-SPEC.md` §4. Caption endings: GUIDE and FREE "…and I'll DM you my free guide.", LINK "…and I'll DM you the link." (LEDGER, added after build).
- **Snapshot (P8):** always starts at ui_mock numbers (1,248 / 1,103 / 312 / 189). One cycle: Comments Triggered +1 and DMs Sent +1; LINK: Link Clicks +1 when "Open" is tapped, and in autoplay the "Open" button gets a press state and counts +1 during step ③; FREE: Leads Captured +1. Each changed cell shows a fern "+1".
- **Removed (P7):** feature-name lines under the "✓ … sent" chip, "+31 more", "Replied to k of n", toast stack + ghost slot, "✓ n sent · SAMPLE" in the composer, the in-phone SAMPLE tags, the DM-screen SAMPLE intro (the screen label covers it). Keep the "✓ Guide sent / ✓ Link sent / ✓ Lead captured" chip in the DM thread.
- **Glitch (finding 9):** no element animates over another element's text, ever. No row-to-toast flights.

## 5b. No keyword ("hello")
The comment posts on the phone as a plain row with "No keyword · no DM" (soft text, 14 px); the step bar shows the no-keyword row of §4 with step ② and ③ greyed; the dashboard does not light up or change. No DM, no banner.

## 6. Timelines
Story tempo (autoplay; t = 0 when typing starts in the phone's comment box):
| t (ms) | Step | Phone (lit) / Dashboard (dimmed unless ③) |
|---|---|---|
| 0 | ① active | Dashboard dims to 45 %. Reel caption mark moves to the keyword. Keyword types into the phone's comment box (120 ms/letter) |
| ~800 | ① | Comment posts at the top of the phone's comments with a spearmint row bar; the matching chip under the phone fills |
| 2,000 | ② active | DM notification banner drops, phone pushes to the DM screen |
| 2,600 | ② | Typing dots → DM bubble → card / email reply → "✓ … sent" chip (as built, same internal timing) |
| 4,400 | ③ active | Phone dims to 45 %, dashboard to 100 %. The viewer's row slides into the dashboard's "Comments on this Reel" (top, pushing the last row out under a fade; no overlap) with "✓ DM sent"; the Snapshot cell(s) tick +1 |
| 5,800 | done | All three steps checked, both screens at 100 %. Rest |
| 9,000 | next | Phone returns to the Reel; next keyword starts (GUIDE → LINK → FREE → GUIDE) |

Quick tempo (visitor taps a chip or presses Enter in the comment box): same steps, same order, ① post ≤ 100 ms after the tap, ② DM bubble on screen **≤ 1.2 s** after the tap, ③ starts ~0.6 s after the bubble, done by ~2.6 s. Autoplay pauses and resumes 8 s after the last input (unchanged).
Phone (< 768): same two tempos; step ③ = the dashboard card over the crop (§3.6). Motion parity must still PASS.

## 7. Reduced motion
From markup, no JS: GUIDE end state, all 3 steps checked, both screens 100 %, phone on the DM with the guide card and "✓ Guide sent", dashboard showing the @-viewer row with "✓ DM sent" and +1 on Comments Triggered and DMs Sent; on phone the step-③ card is visible over the crop.

## 8. Unchanged gates (re-measure after the build)
Motion parity PASS · CLS ≤ 0.02 over a full cycle (both widths) · scrollWidth = viewport at 390 · CTA bottom ≤ 730 at 390 · hero JS ≤ 9 KB gz · hero DOM ≤ 450 · text ≥ 14 px everywhere · tap targets ≥ 44 px · no page errors · prerendered H1 still the LCP.

## 8b. Round 2 (blind-test fixes, 2026-11-15)
F1 first cycle types ~1.2 s after the hero is in view · F2 the comment box shows the autoplay viewer's initial ("A"), "Y" / @you only after the visitor acts · F3 autoplay never presses a chip · F4 resource card "Free guide / Tap to open", "Your link / Tap to open" (body font) · F5 the viewer taps "Open" at the end of ② (GUIDE / LINK), ③ ticks Comments, DMs and Link Clicks +1 (FREE: Leads +1); phone card shows the conversion row, + DMs Sent when it fits · F6 DM banner holds ≥ 1.4 s, handle / full DM line, never truncated · F7 the screen push keeps the outgoing screen at full opacity (no 40 % ghost) · F8 DM context "Reply to a comment · GUIDE" · F9 phone ③ card spans the crop over the bezel (ink border, raised shadow); the phone and its tab dim at ③ · F10 phone caption = pill + line (no dots) · F11 the outgoing dashboard row fades out. Story tempo is now ~10.5 s a cycle (banner 2,000 → push 3,700, "Open" 5,400, ③ 5,900, done 7,300).

## 8c. Round 3 (second blind test, 2026-11-15; both reviewers passed, 7/10 each)
R1 hero step titles Comment / Auto-DM / Result; ③ "You see their click" (GUIDE, LINK) / "You get a new lead" (FREE) · R2 DM chip "✓ Guide sent by Pique" / "✓ Link sent by Pique" / "✓ Lead captured by Pique" · R3 the chip shows ≥ 600 ms before the viewer's "Open" tap (story 700, quick 650) · R4 the "Open" press is momentary, the button returns to normal · R5 banner held ~1.1 s; typing dots (and on desktop the reply context) are already on the DM screen as it arrives; the bubble lands ~350 ms after the push; the thread is never empty · R6 story typing 200 ms a letter, the word held 400 ms, then posted; the rows below make room first and the comment grows in under the "Comments" heading · R7 people renamed from the pool so every initial is distinct and none is "A": autoplay viewer @kavya_m (K), @ira.n (I, replaces @arjun.k), @neha.daily (N, replaces @rohan.m, whose "R" clashed with @riya.saves), @riya.saves (R), @you (Y) · R8 the LINK person's comment is "drop the LINK"; dashboard rows mark the matched keyword; rows ordered @neha.daily (no keyword), @ira.n, @riya.saves so ③ pushes out a keyword row and "No keyword" stays · R9 phone ③ card: pine surface, white text, leaf + "Your Pique dashboard", one Sample tag, the conversion row with a 24 px Funnel Display spearmint "+1", floating over the middle-lower crop (centre at ~74 %), DM result card + chip fade first · R10 chips label "Try it: tap a word" · R11 one 280 ms spearmint underline sweep under the active step's line (desktop bar, phone caption) on each step change. Story cycle ~10.2 s (GUIDE: post 1,200, banner 2,300, push 3,640, chip ~4,910, "Open" 5,610, ③ 6,060, done 7,460).

## 9. Copy ledger (new UI lines; all others come from brand.json, `HERO-SPEC.md` §4 / §11 or PAGE-PLAN)
"Your viewer's phone" · "Your Pique dashboard" · "Sample" · "Try it as a viewer" · the step lines in §4 (titles "Engage / Capture / Convert" are brand.json) · "You comment …" · "No keyword, so no DM" · "Try GUIDE, LINK or FREE" · "No keyword" (dashboard row) · the autoplay viewer's handle (builder records it: **@aarav.learns**). Round 2: "Reply to a comment" (replaces "Replying to your comment") · "Tap to open" · "Your link" (replaces "your link here" / "Your link here") · "You get a new lead" (round-2 "You see the open counted" / "You see the click counted" retired in round 3). Round 3: step titles "Comment" · "Auto-DM" · "Result" · "You see their click" · "Guide sent by Pique" · "Link sent by Pique" · "Lead captured by Pique" (replace "Guide sent" / "Link sent" / "Lead captured") · "Try it: tap a word" (replaces "Try it as a viewer") · handles @kavya_m (autoplay viewer, replaces @aarav.learns), @ira.n "drop the LINK" (replaces @arjun.k "link?"), @neha.daily "saving this 🔥" (replaces @rohan.m "this is so useful"); all three are existing pool lines.
