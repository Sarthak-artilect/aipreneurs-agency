# The AiPreneurs — Design Direction: **[Concept name]**

> Status: draft, 2026-10-28. Every agent building this site reads this file first. It is locked once the owner approves it.
> Facts come only from `../source/`. Conversion plan: `../strategy/CONVERSION-PLAN.md`. Copy: `COPY.md`. Research: `/research/[category]-references.md`.

## 1. Concept

**[Concept name].** One-sentence premise.

**Why it fits this brand, from evidence.** Each point cites a file in `source/`:
- Offer: how the products or services already split or sequence (`products.json`, `content/offer.md`).
- Audience: their day, their doubt, their language (`content/audience.md`).
- Names and language: the owner's own lines, product names, tagline (`content/voice.md`, `content/story.md`).
- Imagery: what the contact sheet or the dropped photos show (`source/contact-sheet.jpg`, `assets/manifest.json`).

**Where the "ahead of the market" feel comes from.** Name the research patterns used (by number from the research file) and how each shows up.

**How the concept serves the primary action.** One paragraph: the hero moment leads the eye to the CTA, not away from it (CONVERSION-PLAN §7).

**Rejected** (2–3 ideas, one line each on why).

## 2. Tokens

```css
:root {
  /* palette: name every colour and say where it came from (brand kit, logo, photos) */
  /* type: Google Fonts only unless the brand kit ships licensed files. --display, --body, --mono */
  /* motion: --ease-out, --ease-inout, --t-fast / --t-base / --t-slow */
}
```
Map the palette onto the starter's surface names: `--bg --ink --metal --haze --accent-line --focus` (see `preview/src/styles/tokens.css`). The primary CTA colour must pass 4.5:1 on its background.
Google Fonts URL for the page `<head>`: `https://fonts.googleapis.com/css2?family=...`

**Logo:** use the real file from `source/assets/web/brand/`. Never redraw it. If BRIEF E1 is `generate`, set a typographic wordmark in the display face and mark it provisional in `missing.md`.

## 3. Motion principles

- Tone of movement and durations.
- One hero moment per page; everything else is a quiet reveal. Motion never delays the CTA or the price.
- Phones: no pinned horizontal travel below 768 px; use scroll-snap rails.
- `prefers-reduced-motion`: what turns off, what the static fallback is.
- Stack: GSAP + ScrollTrigger, Lenis on desktop only, View Transitions for page changes (≤ 400 ms).

## 4. Signature moments (6–8)

1. **Name** (page). What happens, which real content it uses, and the funnel job it serves.

## 5. Pages

Page routes are in `../client.json`. Every section has a **funnel job**: attention · interest · proof · objection · action · orientation.

### Home
Above the fold (CONVERSION-PLAN §7): what · for whom · why you · next step · visual.

| # | Section | Funnel job | Content (COPY.md ref + source file) | Layout | Motion |
|---|---|---|---|---|---|
| 1 | Header | orientation + action | logo, menu from `navigation.json`, primary CTA | | |
| 2 | Hero | attention + action | | | signature moment |
| … | CTA band | action | | | |
| … | Footer | orientation + trust | policies, contact, social, legal line | | — |

### [Each other page in client.json]
Same table. Item pages: gallery, price, options, primary CTA above the fold on phones; delivery and returns in view; pairings.

## 6. Facts and gaps

- Use only `source/` facts. Unknowns become visible placeholders such as `[Founder story — needs client input]`.
- List every fact verified outside the brief (with how it was verified), and every claim the site must NOT make (CONVERSION-PLAN §10).
- Copy the open client questions from `../source/missing.md`.

## 7. Tech

Vite with vanilla JS, scaffolded from `engine/starter/`. Sections live in `preview/src/sections/<name>/` as `section.js` (`render(data)` + optional `mount(el)`) + `section.css`, each with a `Port:` comment naming its counterpart on the delivery platform (BRIEF A8). Primary CTAs, forms and WhatsApp links carry `data-track` names from `../MEASUREMENT.md`.

**Targets:**
- Mobile Lighthouse: performance ≥ 85, accessibility ≥ 95.
- CRO checklist ≥ 16/20, no ★ failed.
- No horizontal overflow at 390 px.
- Works in Safari, Chrome and Firefox.
