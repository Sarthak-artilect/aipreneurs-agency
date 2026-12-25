# {{NAME}} — Design Direction: **[Concept name]**

> Status: draft, {{DATE}}. Every agent building this site reads this file first. It is locked once the owner approves it.
> Facts come only from `../source/`. Research: `/research/[category]-references.md`. Conversion spec: `CRO-SPEC.md` (must-have elements and the first phone screen of every page).
> **Sell plan: `SELL-PLAN.md`** (the product manager's: category, shopper, the sections of every page in selling order, the screens each may take, the pinned-scroll budget, the gate numbers). This direction designs inside it: §5 has the plan's rows in the plan's order.

## 1. Concept

**[Concept name].** One-sentence premise.

**Why it fits this brand, from evidence.** Each point cites a file in `source/`:
- Catalogue: how the collections or categories already split (`collections.json`).
- Imagery: what the contact sheet shows (`source/contact-sheet.jpg`).
- Names and language: product names, taglines, recurring words (`products.json`, `content/*.md`).
- Founder or brand voice: a verbatim line (`content/home.md` or similar).

**Where the "ahead of the market" feel comes from.** Name the research patterns used (by number from the research file) and how each shows up.

**Rejected** (2–3 ideas, one line each on why).

## 2. Tokens

```css
:root {
  /* palette: name every colour and say where it was sampled from */
  /* type: Google Fonts only. --display, --body, --mono */
  /* motion: --ease-out, --ease-inout, --t-fast / --t-base / --t-slow */
}
```
Map the palette onto the starter's surface names: `--bg --ink --metal --haze --accent-line --focus` (see `preview/src/styles/tokens.css`).
Google Fonts URL for the page `<head>`: `https://fonts.googleapis.com/css2?family=...`

**Logo:** use the real file from `source/assets/web/brand/`. Never redraw it.

## 3. Motion principles

- Tone of movement and durations.
- One hero moment per page, in the section the sell plan marks `signature`; everything else is a quiet reveal.
- The first second belongs to the shopper: no preloader or covering intro; headline, price and button readable within 1.5 s.
- Product pictures are painted when they reach the screen: no scroll-scrubbed opacity, clip or mask on cards.
- Pinned scroll per section never exceeds the plan's `pinScreens`.
- Phones: no pinned horizontal travel below 768 px; use scroll-snap rails.
- `prefers-reduced-motion`: what turns off, what the static fallback is.
- Stack: GSAP + ScrollTrigger, Lenis on desktop only, View Transitions for page changes (≤ 400 ms).

## 4. Signature moments (6–8)

1. **Name** (page). What happens, and which real content it uses.

## 5. Pages

Page routes and live paths are in `../client.json`. **Each table has the rows of `SELL-PLAN.md` for that page, in the same order**; "Screens" is the height on a 390 × 844 phone and never exceeds the plan's number. Every must-have row in `CRO-SPEC.md` §4 appears in one of these tables (the "Carries" column holds its ID). The first phone screen of each page follows the plan and `CRO-SPEC.md` §5.

### Shell (every page)
| Section | Content (source file) | Carries |
|---|---|---|
| Announcement bar | | S1 |
| Header | logo, menu from `navigation.json`, search, account, bag with count | S2, S4 |
| Bag drawer, sticky phone bar | | S3, S7 |
| Footer | policies, contact, payment marks, social, open questions | S5, S6 |

### Home
| # | Section (plan id) | Content (source file) | Screens | Motion | Carries |
|---|---|---|---|---|---|
| 1 | | | | | |
| … | the plan's rows, in the plan's order | | | | H1–H11 |

### Collection ([handle])
| # | Section | Content (source file) | Motion | Carries |
|---|---|---|---|---|
| 1 | Header | H1, count, one-line description | | C1 |
| 2 | Filters and sort | from real product types, sizes, colours and prices | | C2 |
| 3 | Grid | the card component with quick add | | C3, C4 |
| … | | | | C5–C9 |

### Product ([handle])
| # | Section | Content (source file) | Motion | Carries |
|---|---|---|---|---|
| 1 | Gallery + buy block | name, rating, price, picker, quantity, Add to bag + Buy now, policy line: all inside the first phone screen | | P1–P12 |
| 2 | Details | description, materials or ingredients, size, care (verbatim) | | P13, P14 |
| … | | reviews, FAQ, cross-sell, sticky buy bar, recently viewed | | P15–P19 |

## 6. Facts and gaps

- Use only `source/` facts. Unknowns become visible placeholders such as `[Brand story — needs client input]`.
- List every fact verified outside the crawl (with how it was verified), and every claim the site must NOT make.
- Copy the open client questions from `../source/missing.md`.

## 7. Tech

Vite with vanilla JS, scaffolded from `engine/starter/`. Sections live in `preview/src/sections/<name>/` as `section.js` (`render(data)` + optional `mount(el)`) + `section.css`, each with a `Shopify port:` comment naming its Liquid file.

**Store shell from the starter:** `lib/bag.js` (mock bag drawer), `lib/track.js` (`data-track` → `dataLayer`), `lib/sticky-bar.js`, `[data-add]` buttons. Restyle them; do not rebuild them.

**Targets:**
- Design rubric ≥ 32/40; CRO checklist ≥ 17/20 with every ★ item met.
- Sell probe: no ✗ on any page (`node engine/tools/sell-probe.js <slug>`), and the product manager's acceptance of every page.
- Mobile Lighthouse: performance ≥ 85, accessibility ≥ 95.
- No horizontal overflow at 390 px.
- Works in Safari, Chrome and Firefox.
