# Outreach kit

Stage 8b. One deck, one audit page, one video template and one email template. Per brand, only the brief changes: `clients/<slug>/outreach/outreach.json`.

> **This file is the kit's mechanics: fields, limits, commands. How to think is in `library/pitch/`** (the laws, the slide playbook, the review rubric). Read those first.

**The offer in one line:** we have already studied your store on a phone and rebuilt part of it. Open it.

## What gets made

| Piece | File in `clients/<slug>/outreach/` | Fixed shape |
|---|---|---|
| Spine | `SPINE.md` | Written before the brief: what a founder says after five seconds of each page, and the thread (fact → consequence → what it means → fix → gain) |
| Measurements | `MEASURED.md`, `probe/` | What was measured on the live store and on the hosted preview, on the day the deck was built, and what the deck must not say |
| Deck | `deck.pdf`, `deck.html`, `slides/slide-1…7.png`, `slides/phone/` | 7 upright pages, 1080 × 1350, read alone on a phone: cover · the hook · the proof · one fix page per problem · the ask. About 390 words |
| Audit page | `audit.html` (and `audit-phone.png` for review) | One web page for a founder who wants the detail: what a phone shopper sees today, the problems, today → preview, how it was measured. Figures and technical terms belong here |
| Video | `video-script.md`, `storyboard.png`, `video/walkthrough-*.mp4` | 60 s, 4 beats: the opening and ending are the same for every brand (`agency.json`); the middle is this brand's |
| Email | `email.md` | 3 subject lines, a body of 50 to 100 words: one thing we liked, one finding, one link, one question |
| Check | `check.json` | READY or NOT READY, with every gap and problem, and the word count per page |

## The seven pages

| # | Page | Drawn from | What it shows |
|---|---|---|---|
| 1 | Cover | `pages[].label`, `to`, `brand` | "Your Home, Luna and Medusa pages, rebuilt for mobile." · who it is for · "a working concept, built from your public store" · the preview link · their own photographs |
| 2 | The hook | `problems[].title`, `.proof`, `.shot`, `.focus`; `deck.stake` | "3 things costing <Brand> sales on mobile" · the stake · each problem as what a shopper meets, the figure small under it, their own screen beside it · "All three are already fixed in your preview." |
| 3 | The proof | `deck.proof`, `problems[].title`, `.measured`, `.means`; `measuredOn`, `links.audit` | The same three: what we measured, then what it means for the business · "Measured on <site>, on a phone-size screen, <date>." · the audit link when the page is hosted |
| 4–6 | One fix page per problem | `problems[].fix` | "2 of 3 · Medusa" · what a shopper meets now · "Today", small and grey, with "Your preview", large: two phones for a fix you can see across a room, two zoomed strips of the same place (`zoom`, `fix.zoom`) for a fix made of words · the gain · "Open Medusa →" |
| 7 | The ask | `ask.page`, `deck.question`, `preview.needs`, `preview.also`, `agency.json` | One step and its link · one question · what happens after · "This is a concept… Two things need you: …" · also rebuilt · who to talk to · "No promised numbers." |

The look is the agency's house deck (Clash Display, Schibsted Grotesk, paper, ink, green). Red is today and green is the preview on every page. Styles: `deck.css` (the deck), `audit.css`, `storyboard.css` (the wide working sheet for the video); fonts and logos: `assets/`.

## Story mode (the owner writes the pages)

When the brief holds a `story` array, the builder renders those pages instead of the hook deck. Each page has a `type` and its own fields; pictures and before/after pairs still come from `problems` (three, with `capture` / `fix.capture` / `zoom`), and `pages[].label` names the built pages. First used for Only What's Needed on 4 Dec 2026, where the owner set the order cover · index · findings · built · impact · pairs · ask and the positioning (the audit and the enhanced experience; the three pages as examples).

| type | Fields | Word budget |
|---|---|---|
| `cover` | `headline`, `copy[]`, `linkLabel` | 66 |
| `index` | `headline`, `lines[]` (numbered from 3) | 50 |
| `findings` | `headline`, `intro`, `items[] { bold, line }` (the first three get the problem captures), `note` | 135 |
| `built` | `headline`, `copy[]`, `closing` (the three preview phones with "Open … →") | 100 |
| `impact` | `headline`, `items[] { label, line }` | 95 |
| `pairs` | `headline`, `copy[]`, `rows[] { label, today, now }` (Today beside New, one row per problem) | 110 |
| `ask` | `headline`, `copy[]`, `cta`, `ctaLine`, `linkLabel` | 80 |

In story mode the stake, the proof headline and the per-problem `proof` / `means` / `gain` fields are not required; the swap test runs on the cover's headline and copy together. Everything else holds: the 33 px floor, the page height, technical words, hedges, the three-day limit on `measuredOn`, and a source for every claim.

## The brief

| Field | What it holds | Limits the check enforces |
|---|---|---|
| `measuredOn` | The date the live store and the preview were measured, as it should print | A build more than three days after it fails |
| `problems` (exactly 3) | The thread. Each: `title` (the consequence), `proof` (the figure), `measured`, `means`, `shot` or `capture`, `focus`, `zoom`, `say`, `source`, and `fix` { `page`, `line`, `was`, `gain` { `label`, `was`, `now` }, `shot` or `capture`, `zoom`, `source` } | `title` 9 words, no digit and no unit · `proof` 8 · `measured` 18 · `means` 13, no hedge · `fix.line` 9 · `fix.was` 6 · `fix.page` must be a built page · a picture for every fix |
| `deck` | `stake` and `proof` (both required), and optional replacements for the built headlines: `hook`, `wayOut`, `ask`, `question` | `stake`: no figure, no hedge, must name sales, orders or a shopper leaving. A replaced headline must name the brand, a page or a product |
| `pages` (home, collection, product) | `label` as the founder says it, `at` for the shots, `also` | Exactly three, in that order |
| `preview` | `url`, `needs` (what still needs the founder, three at most), `also` (pages that fix none of the three, as links) | |
| `ask` | `page`: which built page the last page asks them to open | |
| `to` | `founder`, `firstName`, `source`, `channel` | A founder with no source is a problem |
| `hook`, `audit`, `video`, `email`, `links`, `film`, `log` | As before | Audit: 5 to 10 problems, 3 screens. Video: word budgets, numbers as words. Email: 50 to 100 words, no figure in a subject |

## What the check fails

| Check | Law |
|---|---|
| A problem's title with a digit or a unit in it | L1 |
| A headline that is a section label, or would fit any brand | L2 |
| A stake with a figure, a hedge, or no word about sales | L3, L12 |
| A fix that names no built page, has no picture, or has no gain | L5, L7 |
| A page over its word budget (40 · 75 · 132 · 40 each · 88) | L8 |
| A measurement more than three days old; a missing `measuredOn` | measure on the day |
| A zoom strip taller than 200 px of the screen, or a `fix.zoom` with no `zoom` | L5 |
| Text under 33 px; a text block over four lines; content taller or wider than the page | L8, L10 |
| A technical term (px, MB, page weight, hero, sticky, SEO, CTA, UX…) | plain words |
| A hedge (may, might, could…) in a title or a business line | L12 |
| A promised lift in sales, orders or conversion; a claim with no source | facts |
| The old brief shape (`observations`, `impact`) | |

## Rules

1. **Think first.** `library/pitch/` before the brief. The spine before the brief.
2. **Measure on the day.** Every claim about the live store is measured on the day the deck is built, and the hosted preview is measured the same way (`sell-probe.js --live` and `--base`). Read the frames, not only the numbers. Keep it in `MEASURED.md` and `probe/`. Rebuild before sending later: banners, forms and prices change in days.
3. **A gain needs both sides.** The same measure, today and in the preview, measured the same way. If the preview is worse on a measure, do not use it and write the weakness down.
4. **No promised numbers.** A stake is a direction. A figure about their sales, orders or conversion is never printed.
5. **Every claim has a source**: a file in the brand folder, or `MEASURED.md` in the kit.
6. **Gaps stay visible.** A value that starts with `[needs` is printed as it is and keeps the kit at NOT READY.
7. **A fresh reader reviews it.** `revamp-pitch-critic` scores the built pages against `library/pitch/RUBRIC.md` (17 of 20, every ★ at 2) before Sarthak sees them.
8. **Paid steps are pitched first.** Voice and avatar generation cost credits: show the option and its cost, wait for a yes.
9. **Nothing is sent or published without Sarthak's yes.** Hosting the audit page, the deck and the film, and sending the pitch, are his decisions, per brand.
10. **The audit page is its own small site.** Export it with `audit-export` into a folder named `<slug>-revamp-audit` and deploy that. Leave `links.audit` empty until the hosted page says what the deck says.

## Commands

```bash
node engine/tools/sell-probe.js <slug> --live --out clients/<slug>/outreach/probe            # the live store today, on a phone
node engine/tools/sell-probe.js <slug> --base <preview link> --out clients/<slug>/outreach/probe   # the hosted preview, the same way
node engine/tools/outreach.js <slug> init          # write the brief from client.json and the audit files
node engine/tools/outreach-film.js <slug> shots    # the built pages (pages[].at), the live moments (problems[].capture) and the fixes (problems[].fix.capture)
node engine/tools/outreach.js <slug>               # deck + audit page + script + storyboard + email + check
node engine/tools/outreach-film.js <slug> film     # 18 s walkthrough of the preview (add --phone for 9:16, --each for one clip per page)
node engine/tools/outreach.js <slug> audit-export --to <dir>   # the audit page as a folder to host
node engine/tools/outreach.js --status             # engine root: every brand's kit in one table
```

`--url <preview link>` on `outreach-film.js` photographs and films the hosted preview instead of a local build. `--out <dir>` on both tools writes the kit somewhere else. A brand folder made before this kit existed can call the engine's copy: `node ../Revamp-Engine/engine/tools/outreach.js <slug>`.
