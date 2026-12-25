# Pique V3 hero: clarity audit

> 2026-11-15 · After the 6a checkpoint. Owner: "concept looks good, but I can't understand anything from the animation: the phone, the left and the centre one." **Audit only; nothing changed in the build.**
> Evidence: `record.mjs` (video + change log of the autoplay, desktop 1440×900 and phone 390×844), `desktop-events.json`, `phone-events.json`, `sheet-desktop.jpg`, `sheet-phone.jpg`. Videos (`*.webm`) and `frames/` are not committed; rerun the script.

## The one sentence the hero must teach
"Someone comments a word on your Reel → Pique DMs them what they asked for → you get the lead."
Test: after one autoplay cycle, a first-time visitor can say this back. Today they can't (owner, first viewing).

## What the visitor sees (desktop autoplay, measured)
| Time | Left | Centre | Phone |
|---|---|---|---|
| 0–3 s | Headline, field "Type the word", 3 chips | Stats card, 5 comments, empty "DMs land here" box | Ananya's Reel + 4 other comments |
| 3.0–3.9 s | GUIDE types itself | Keyword marks appear in comments | The same word types in the phone's comment box; marks in the caption |
| 3.9–5.5 s | Chip turns green | Rows light up, "DM sent" pills, rows fly down into toasts over "Replied to 0 of 20" (text overlaps), numbers tick | "@you GUIDE" posts, "DM sent" pills, banner drops, screen slides to the DM, bubble + card + "✓ Guide sent" |
| 5.5–11.7 s | still | still | still |

174 DOM changes in 1.5 s, in all three columns (about 900 px apart). Then about 6 s with nothing moving.

## Findings (ranked)
| # | Finding | Where | Severity |
|---|---|---|---|
| 1 | **No setup.** The cause ("Comment GUIDE and I'll DM you my free guide") is small type inside the phone; on phones it is cut to "…DM yo…". Nothing says "watch this". | phone | high |
| 2 | **Two points of view, no labels.** The phone is the follower's screen (Reel, then their inbox); the centre is the creator's dashboard. Neither says whose screen it is. Both show "comments on this Reel" with different people. | centre + phone | high |
| 3 | **Everything moves at once in 3 places.** Typing shows twice (left field and phone), then rows, pills, toasts, banner, screen slide and numbers all land within 1.5 s. The eye can follow one place. | all | high |
| 4 | **Visitor's role unclear.** "Type the word" asks a creator to act as a follower without saying so, and the field sits far from where the comment lands. | left | high |
| 5 | **Rhythm: 1.5 s of action, 6 s of nothing.** The payoff is over before it is read; the rest gives no hint what just happened. | all | medium |
| 6 | **Product words, not visitor words.** "Campaign Snapshot", "Comments Triggered", "Replied to 20 of 20", "+31 more", "Freebie / link delivery", "Keyword triggers", "Lead capture", "Freemium entry". | centre + phone | medium |
| 7 | **Noise.** 6 SAMPLE tags, 3 dashed boxes, the empty "DMs land here" slot. | centre | medium |
| 8 | **Overlap glitch.** At ~5 s the rows flying into toasts overlap "Replied to 0 of 20" and each other (garbled text); the phone's slide clips the "DM sent" pills. | centre + phone | medium |
| 9 | **Phone layout: cause cut, result half-shown.** The Reel is one truncated line; the DM shows in a 3-row window; the result numbers sit under the CTA. | phone 390 | high |

What works: headline + subhead are clear; the colours, phone craft and speed of response are good; the owner liked the concept.

## Fix options (owner picks)
- **A. Narrated story (recommended).** Keep all three parts, add a narrator: a 3-step bar (① follower comments GUIDE → ② Pique sends the DM → ③ you get the lead) that lights up step by step; labels "Your follower's phone" / "Your Pique dashboard"; one place moves at a time, the rest dims; the setup line shown big first; "Try it as a follower" field under the phone; plain words; one "Sample demo" label per screen; fix the overlap. Phone: one caption line above the phone that changes per step, setup line never truncated. DM still lands in about 1 s; each step holds long enough to read, then a 4 s rest.
- **B. One phone.** Remove the centre column from the hero. The phone tells the whole story (Reel → comment → DM) with two small result cards beside it ("DM sent", "+1 lead"). Dashboard moves to its own section. Easiest to read, closest to the references, less "advanced".
- **C. Two screens, one arrow.** Follower's phone and creator's dashboard side by side under "Your follower sees" / "You see", with a visible line carrying the comment across and the DM back. Most advanced look, heaviest build, busiest on phones.

Verification after the fix: a fresh reviewer agent gets only the frames of one cycle and must write the one sentence above; plus the 6a measures (parity PASS, CLS ≤ 0.02, CTA ≤ 730 at 390).
