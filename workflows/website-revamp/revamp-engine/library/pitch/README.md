# The pitch brain

What the engine reads before a founder receives anything from us: the deck, the video script, the email. The build check (`engine/tools/outreach.js`) can tell whether a deck is correct: sourced, inside its limits, free of technical words. It cannot tell whether a founder will care. This folder holds that judgement in files, so it does not depend on who, or which model, writes the pitch.

**Why it exists.** Three reviews of the KK deck (23, 24 and 29 Nov 2026) came back to one cause: the deck was written from the auditor's chair, not the founder's. The first two were answered with a narrow check. The third, from an agency-side reader, is in `evidence/`, and became the laws here.

| File | What it is | Read by |
|---|---|---|
| `PITCH-MINDSET.md` | The reader and the one job, the twelve laws, the claim ladder (what we may say about money), eleven tests, twenty anti-patterns and how to detect each, how to work | writer, critic |
| `SLIDE-PLAYBOOK.md` | Slide by slide: the job, what a founder says after five seconds, the headline shape, the picture, the copy budget, "not this → this shape". Also the video, the email, and slide shape by channel | writer, critic |
| `RUBRIC.md` | The review: ten criteria out of 20, the ★ items, the gate (17, every ★ at 2), what the critic returns | critic |
| `READING-LIST.md` | The 35 sources behind the laws, one slide-level rule each, where they disagree and what we do, and the popular statistics we must never quote | whoever challenges a law |
| `evidence/` | Every outside review of a pitch: the notes, the causes, the law each became, and the deck scored with the rubric | whoever changes a law |
| `research/` | The source sheets the reading list was built from, and `2026-12-03-outreach-examples.md`: 34 opened examples of how agencies reach out cold (unsolicited redesigns, audits, video, email texts, deck galleries) with patterns and a copy/avoid table; `2026-12-04-deck-structures.md`: 16 pitch frameworks (Raskin, Dunford, Klaff, StoryBrand, Duarte, Minto, PAS/BAB, Challenger, investor outlines, Gong / Corporate Visions / Storydoc data) compared on how they portray the problem, the turn, the solution and the close, with a recommended 7-page order | whoever checks a source, or wants to see what others send, or challenges the page order |

## Who uses it, and when

| Step of `/revamp-outreach` | Agent | Reads |
|---|---|---|
| Write the spine, then the brief | `revamp-pitch-writer` | `PITCH-MINDSET.md`, `SLIDE-PLAYBOOK.md` |
| Review the built slides as a stranger | `revamp-pitch-critic` | `RUBRIC.md`, then the other two |
| Facts | `revamp-fact-checker` | the brief against `source/` and `audit/` |

## How it learns

- **Every review is a finding.** A note from Sarthak or an outside reader goes into `evidence/` on the day: the note, what the deck had, the cause, the law. Then ask the three questions in `PITCH-MINDSET.md` §7 step 6, so the class is fixed and not the instance.
- **A law changes only with evidence**: a review, a source added to `READING-LIST.md`, or results.
- **Results.** After a pitch is sent, the brief's `log` records the reply and the meeting. When five decks have gone out, compare the ones that got a reply with the ones that did not, and write what differed into `evidence/`.

## The deck builder and the laws

`engine/tools/outreach.js` was rebuilt to the laws on 29 Nov 2026 (first decks: KK and Sarkar). What it now does by construction, and what is still open:

| Law | In the builder |
|---|---|
| L1 | The consequence is the large line (`problems[].title`); the figure is the small proof line. The check fails a title with a digit or a unit in it |
| L2 | No section labels are printed. The cover and hook headlines are built from the brand's name and page labels; the check fails a replacement that would fit any brand |
| L3 | `deck.stake` is required and checked (no figure, no hedge, must name sales or a shopper leaving). The hook page ends on "All three are already fixed in your preview." |
| L4 | `problems[].capture` photographs the live store at the moment of the problem: seconds after the tap, or a scroll position (`outreach-film.js shots`) |
| L5, L6 | One fix page per problem: "Today", small and grey, with "Your preview", large. Two phones, or two zoomed strips of the same place when the fix is made of words (`zoom`, `fix.zoom`). No desktop frame anywhere |
| L7 | Every page is drawn from the one `problems` array: three items, same order, same words. A fix must name a built page. Pages that fix none of the three are links on the last page (`preview.also`) |
| L8 | A word budget per page; nothing under 33 px; no text block over four lines |
| L9 | "A working concept, built from your public store" on the cover; `preview.needs` on the last page |
| L10 | One shape: upright, 1080 × 1350. Each page is also written at 390 px wide (`slides/phone/`) |
| L11 | The last page: one step, one link, one question |
| L12 | The check fails a hedge in a title, a business line or the stake |
| Email | 50 to 100 words, one finding, one link, one question, no figure in the subject |

**Still open**

| What | Why it matters |
|---|---|
| The audit page (`audit.html`) keeps its old layout | It is the detail layer and reads well on a phone, but it has not been reviewed against the laws |
| The video script and storyboard keep their shape | Only the brand's two lines follow the laws; the on-screen text rules are in `SLIDE-PLAYBOOK.md` and not checked |
| A measured gain is typed into the brief | The builder does not yet read it from the probe files, so a stale figure is possible. `MEASURED.md` and `measuredOn` (a build fails after three days) are the guards |
| Nothing compares what the preview itself prints with what was measured | Sarkar's preview showed 967 reviews beside a deck that said 1,193. The critic caught it; a script should |
| The hook's small pictures are a crop of the whole screen | At 68 px wide on a phone they are shapes, not proof. The proof is on the fix pages |
| No wide (16:9) build | Only needed if a founder asks for slides to present |
