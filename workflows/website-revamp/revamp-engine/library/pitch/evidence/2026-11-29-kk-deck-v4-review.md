# Review of the KK deck, version 4 (29 Nov 2026)

**What was reviewed:** the 6-slide Kritika Khurana Jewels deck (16:9 PDF, 687 words), sent as a file in a WhatsApp chat.
**Who reviewed it:** a friend of Sarthak's who has worked with many clients on the agency side.
**Her scope:** the problem slide (she calls it "1st slide") and the solution slide ("3rd slide"). She did not comment on the cover, the cost slide, the benefit slide or the last slide.
**What was done with it:** nothing was changed on the KK deck (Sarthak's instruction). The notes became the laws in `../PITCH-MINDSET.md`.

## 1. Her notes, and the law each one became

| # | Slide | Her note | What version 4 had | Law |
|---|---|---|---|---|
| 1 | Problem | Name the three issues as plain consequences, not measurements: "Blank screen, no way in." · "Asked for their phone number before seeing a product." · "Can't find the Add to Cart button." | "A 10.7 second wait for the first picture" · "A sign-up form blocks every page" · "Add to cart is almost 2 screens down", each under a big red number | L1 |
| 2 | Problem | Cut the grey paragraphs to one short line or remove them. "Slide 1 just has to hook." The later pages can explain | Three grey paragraphs of 13 to 15 words each | L8 |
| 3 | Problem | Add one line tying it to money, such as "This is where mobile shoppers drop off." Brands respond to lost sales more than to speed metrics | No money word on the slide. The cost was on the next slide | L3 |
| 4 | Problem | Replace "01 THE PROBLEM" with "3 things costing Kritika Khurana Jewels sales on mobile". A count pulls the eye; the word "problem" does not | The eyebrow was the section label "The problem" | L2 |
| 5 | Solution | "We rebuilt the three pages that sell" is generic. Make it about their brand and the fact that the work exists: "Your Home, Luna and Medusa pages, rebuilt for mobile." (Sarthak prefers this one) | A headline that fits any brand | L2, L9 |
| 6 | Solution | Show before and after in each column: a small greyed "Before" with a red tag, next to a large "After" with a green tag. "Right now there's no sign that anything changed." | Only the new pages were shown | L5, L7 |
| 7 | Solution | Lead with the phone, not the desktop. The problem was on mobile, so the fix should be too. The phones are small and half hidden | A desktop browser frame 465 px wide with a 140 px phone in front of it | L6 |

## 2. Why we missed them: six causes

| Cause | What happened | Her notes it explains |
|---|---|---|
| **A. We wrote from the auditor's chair** | We named what we measured (10.7 s), not what it does to a shopper or costs the founder. Round 6 changed the vocabulary (px became "screens") but not the point of view | 1, 3 |
| **B. We printed our outline on the slides** | Sarthak gave the order of the argument: problem, implication, solution, benefit. We typed those words onto the slides as eyebrows, and wrote headlines that describe a section instead of making a claim about this brand | 4, 5 |
| **C. The proof did not match the claim** | When three redesign slides became one, the "today" picture was dropped, so nothing showed a change. The desktop frame stayed large because it flatters the design, although every problem in the deck is "on a phone" | 6, 7 |
| **D. Text was judged by "does it fit", never by "will anyone read it"** | The build checks overflow, 18 px, four lines and character limits. Nothing asks whether a line earns its place | 2 |
| **E. Safety rules were applied as timidity** | "No promised lift" and "never invent a claim" forbid invented numbers. We also avoided every money word and hedged ("may leave"). A stake is not a promise | 3 |
| **F. The writer was the only reviewer, and reviewed craft** | Slides were checked for alignment, overflow and jargon. Nobody looked at a slide for five seconds and wrote down what a founder would take from it. Nobody looked at it at the size it was sent | all |

### The pattern across three reviews

| Review | Verdict | What we did | What the cause was |
|---|---|---|---|
| Round 2 (23 Nov, Sarthak) | "Looks congested, the points should be very clear" | Added a spacing check | A |
| Round 6 (24 Nov, Sarthak) | "Technical, not readable, not understandable for a non-technical founder" | Added a check for technical words | A |
| Round 7 (29 Nov, this review) | Measurements, grey paragraphs, generic lines, no visible change | This file | A, B, C, D, E, F |

Three reviews had one cause, and twice the answer was a narrow check for the words named in the review. Fixing the instance let the same cause return in a new form. This is now anti-pattern 15 and step 6 of "How to work" in `PITCH-MINDSET.md`.

## 3. What she did not say, and the same laws find

Found by running `../RUBRIC.md` over the whole kit, not only the two slides she commented on.

| Where | What is wrong | Law |
|---|---|---|
| **The file itself** | It was sent on WhatsApp. On a phone held upright a 1920 px slide is shown at 20%: the 62 px headline is 12.6 px, the 29 px red titles are 5.9 px, the grey text is 4.5 px and the bullets 4.1 px. Only the headlines can be read. The text-size check (18 px) assumed a laptop | L10 |
| Problem slide, picture 1 | The claim is a slow, empty start. The picture shows the page after it loaded: a striking dark photograph. The picture argues against the words | L4 |
| The thread | Problems: Home, Every page, Medusa. Solution columns: Home, Luna, Medusa. Benefit cards: four. The sign-up form has no fix shown, Luna has no problem stated, and the fourth benefit ("reasons to buy") appears nowhere earlier | L7 |
| Cost slide | Column one repeats the measurement titles. Column two is a guess with a hedge ("and may leave") | L1, L12 |
| Solution slide | 155 words, nine two-line bullets in 20 px grey | L8 |
| Benefit slide | Eyebrow "The benefit" is a label. "What changes for you, measured on a phone." fits any brand. Card labels name measures ("First picture · Home"). "Hidden → Shown" says nothing without its paragraph | L2, L1 |
| Cover | "A new digital experience for …" is the phrase every agency uses. It does not say that the work is built or what is at stake | L2, L9 |
| Last slide | Three steps, an audit link, three contact lines and a services sentence with "UI/UX": at least five things to do, none of them first | L11 |
| Video, beat 2 (already rendered) | "Home takes ten point seven seconds to show. A form covers every page within six seconds." Measurement-led, and "1,504 px" is on screen | L1 |
| Email | "Here is one thing we measured on a phone." The three subject lines fit any brand | L1, L2 |

## 4. Where her example wording meets our fact rule

Her instinct is right in every note. Two of her example lines need care, because a consequence is still a claim (`PITCH-MINDSET.md` §3).

| Her line | What we hold | Ruling |
|---|---|---|
| "Blank screen, no way in." / tag "Blank screen for 10 seconds" | `audit/report/home.md`: for the first 6 s a phone shows "a dark, moody video frame… No words, no button". The 10.7 s is when the main picture finished under the test's slow network. We hold no frame of a blank screen | Not as written. Either capture the frame (`sell-probe.js --live` saves the page at 1 s and 3 s) and use it as the picture, or say what the picture shows: "A dark video. No words, no way in." |
| "This is where mobile shoppers drop off." | We have no analytics from the brand. As a general statement about a phone shopper it is our judgement, backed by three measured barriers | Allowed as a stake (level C). Not allowed as "your shoppers drop off here" or with a percentage |
| "Can't find the Add to Cart button." | The picture is the first phone screen of the product page, and there is no button on it | Allowed: the picture shows it |

## 5. The exam: version 4 scored with the new rubric

| # | Criterion | Score /2 |
|---|---|---|
| 1 ★ | Problems named as consequences | 0 |
| 2 ★ | Headlines are claims about this brand | 0 |
| 3 ★ | Money on the problem slide | 0 |
| 4 ★ | The picture is the proof, in the medium of the problem | 1 |
| 5 ★ | Change shown as before and after | 0 |
| 6 | One thread | 0 |
| 7 | Copy budget | 0 |
| 8 | The work exists, one ask | 1 |
| 9 | Fits the channel | 0 |
| 10 ★ | True, sourced, unhedged, plain | 1 |
| | **Total** | **3 / 20 · gate is 17 with every ★ at 2 · FAIL** |

Version 4 passed the build check with 0 problems. The build check measures whether the deck is correct. It does not measure whether a founder will care.

## 6. What the sources changed after this review

The laws were first written from her notes, then checked against 35 sources (`../READING-LIST.md`). Her notes held. Five of our own readings of them did not, as first written.

| First draft of the law | What the sources say | The law now |
|---|---|---|
| Put the loss on the problem slide | Fear-led messages work when the fix is shown to be doable, and a problem alone predicts nothing (P13, P07). Losses are not generally stronger than gains (P12) | L3: the stake is said once, as a mechanism, and the same slide says the fix is already built |
| Always show before and after | Look-alike pictures lose the picture advantage (P17). Hopkins calls before-and-after ads follies of the past (P14) | L5: a pair only if it differs at a glance at phone size, cropped to what changed, the after larger |
| Fewer words is better; no grey text | A deck read alone must explain itself (P06, P03) | L8: two layers. Headline and picture carry the glance; one readable sentence per item may sit under them |
| One small ask | Top sellers ask for the highest commitment the buyer can realistically give, and the buyer voicing the need is what predicts a sale (P07) | L11: one step, then one question |
| Send it on WhatsApp in an upright shape | A business account may message only people who opted in (P33). A PDF on a phone is poor in itself (P19) | L10: the first touch is an email or an introduction, led by a link that fits a phone |

Also found: five statistics we might have reached for are not traceable (`../READING-LIST.md` §3), including Ogilvy's "five times as many read the headline".

## 7. Open

- Any notes she has on the cover, the cost slide, the benefit slide and the last slide: add them here as section 8.
- The deck template cannot yet pass criteria 3, 4, 5 and 9 (`../README.md`, "Template debt").
- Which decks get a reply: fill the brief's `log` after sending, so the laws can be checked against results.
