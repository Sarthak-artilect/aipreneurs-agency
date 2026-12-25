# Pitch rubric: the review before Sarthak sees a deck

> Used by `revamp-pitch-critic`. Laws and tests are in `PITCH-MINDSET.md`; slide rules in `SLIDE-PLAYBOOK.md`. The build check (`outreach.js`) says whether the deck is correct: sourced, fits, no technical words. This rubric says whether a founder will care. Both must pass.

**Gate: 17 of 20, and every ★ at 2.** Two fix rounds at most, then it goes to Sarthak with the open items listed.

## Order of the review

1. **Look before reading.** Open each slide image for five seconds, in order. Write one sentence per slide: what a founder would say it told them. Do this before opening the brief or the spine, so the reading is a stranger's.
2. **Shrink it.** Open `slides/phone/slide-N.png`: each page at 390 px wide, which is what a phone held upright shows. List what can still be read.
3. Open `outreach/SPINE.md` and compare your sentences with its lines.
4. Score the ten criteria. Each score names the slide and what is visible on it.
5. Run the truth test on every claim, against the source files in the brief. Read the headlines alone, in order: they should tell the case.
6. Read the covering email against the last table rows of `SLIDE-PLAYBOOK.md`: 50 to 100 words, one finding, one link, one question, no pitch, no figure in the subject.

## The ten criteria

| # | Criterion | Law | 2 | 1 | 0 | Who fixes |
|---|---|---|---|---|---|---|
| 1 ★ | Problems are named as consequences | L1 | Every problem's largest words say what a shopper meets or the founder loses; the figure is a small proof line | One of them leads with a measurement | The titles are measurements, or a number is the biggest thing | brief |
| 2 ★ | Headlines are claims about this brand | L2 | Every headline passes the swap test (it is only true of this brand) and none is a section label | One generic headline or one label | Labels as eyebrows, or two or more generic headlines | brief, template |
| 3 ★ | Money is on the problem slide, with the fix in sight | L3 | The headline or one line under it names sales, orders or a shopper leaving, at claim level C, and the same slide says the fix is already built | The stake is there with no way out, or the stake is only on the next slide | No stake anywhere before the solution | brief, template |
| 4 ★ | The picture is the proof, in the medium of the problem | L4, L6 | With the words covered, every picture shows its problem or its fix; a phone problem has a phone picture as the largest picture | One picture needs its caption, or one slide leads with desktop | A picture argues against its claim, or desktop leads throughout | brief, template |
| 5 ★ | Change is shown as a pair that differs at a glance | L5 | Every fix has its "today" beside it: same device, cropped to what changed, red tag and green tag, and the two can be told apart at the channel's width | Pairs are there but look alike at phone size, or before and after sit on different slides | New pictures only | template |
| 6 | One thread | L7 | The same items, order and words from the hook to the last fix page | Same items, different words or order | A fix with no problem, a problem with no fix, or a new item late in the deck | brief |
| 7 | Two layers, inside the budget | L8 | On every slide the headline and picture work alone in a glance, any sentence under them can be read at the channel's width, and the slide is inside its budget | One slide over, or one that cannot be understood without a voice | Paragraphs, or bullets of two lines, on a hook slide | brief, template |
| 8 | The work exists, and there is one ask | L9, L11 | The fix headline names their pages; each new picture has "open it"; the preview is called a concept with what needs the founder; the last slide has one step in the largest type and one question | Links exist but the headline does not say the work is built, or the last slide has two equal asks | No link on the fix slide, or a menu of asks | brief, template |
| 9 | Fits the channel | L10 | At the channel's width everything that matters is 12 px or larger, and the file was opened on a phone in the app it will be sent through | Headlines and item titles can be read; proof lines cannot | Only the headlines can be read | template |
| 10 ★ | True, sourced, unhedged, plain | L12, claim ladder | Every claim has a level, a source and, for a consequence, its picture; no hedge; no technical word | One hedge, or one consequence a little stronger than its picture | A level D claim, an unsourced claim, or wording the picture contradicts | brief |

"Who fixes" says where a failure goes. **brief**: the writer rewrites `outreach.json`. **template**: the deck builder (`engine/tools/outreach.js`, `deck.css`) cannot do it yet; report it as an engine finding, do not send it back to the writer.

## What the critic returns

1. The five-second sentences, one per slide, written before reading the brief.
2. What can be read at the channel's width, per slide.
3. The score table: ten rows, a total out of 20, PASS or FAIL.
4. Fixes, most severe first. Each one names the slide, the law, what is visible, and the rewrite in full ("Slide 2, L1: title 1 reads 'A 10.7 second wait for the first picture'. Rewrite: 'A dark video. No words, no way in.' Move '10.7 s' to the proof line."). "Make it punchier" is not a fix.
5. Template findings, listed apart.
6. Any claim that failed the truth test, with the source file that was checked.
