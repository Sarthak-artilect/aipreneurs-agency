# Kritika Khurana Jewels — Design Direction: **Two Skies**

> Status: proposed, 2026-10-25. Every agent building this site reads this file first.
> Facts come only from `../source/`. Research: `/research/futuristic-jewellery-references.md`.

## 1. Concept

**Two Skies.** The store runs on a day–night engine. **Solaris** is the sun: warm bone, molten gold, daylight. **Luna** is the moon: deep space ink, chrome silver, starlight. Moving between them is an *eclipse*, a single signature transition that flips the whole interface.

**Why it fits this brand, from evidence:**
- The catalogue is already split this way: Solaris has 14 pieces and Luna 22 (`collections.json`).
- The imagery is literally gold versus silver. The contact sheet shows warm molten gold (Theia, She's The Sun, Eos) against chrome and oxidised silver (Ondre, Odix, Under The Stars).
- Product names are celestial and mythological: Theia, Eos, Medusa, Under The Stars, She's The Sun, Moon Beam.
- The founder's voice is about mixing and layering "your own way" (Founder's Note, `content/home.md`). The day–night switch makes that personal: you choose your sky.

**Where "futuristic" comes from** (research synthesis, patterns 1–4 and 7). Motion, type and story structure carry it, not heavy 3D:
1. Chaptered worlds: Solaris and Luna as scroll chapters (Cartier, Indigo Laboratory).
2. Kinetic, variable display type (Coutumes, JURI).
3. App-like page transitions (Rouvenat).
4. Shoppable editorial portraits (Bulgari Eclettica, Sarah & Sebastian).
5. Stark two-palette system (Romantika, Cartier).

**Rejected**
- *Y2K cyber-chrome.* Trend-driven, it would cheapen the heritage-inspired pieces (Theia, Lumi, Maialana).
- *Full WebGL universe.* Too heavy for Indian 4G phones and an Instagram-first audience. It reads as a campaign microsite, not a store.
- *Real 3D product spin.* We have only 2–5 photos per product and no 3D models. Faking it would look cheap. Offer it as a phase-2 upsell with commissioned 3D or photogrammetry for 3–5 hero pieces.

## 2. Tokens

```css
:root {
  /* Solaris (day) */
  --sol-bg:     #f1ebe1;  /* sunlit bone */
  --sol-ink:    #1b1510;
  --sol-gold:   #c08a2c;  /* molten gold, sampled range from product shots */
  --sol-ember:  #7a4316;
  --sol-haze:   #e3d6c2;
  /* Luna (night) */
  --luna-bg:    #07080c;  /* deep space ink */
  --luna-ink:   #eceae4;  /* starlight */
  --luna-silver:#b9bec8;  /* chrome */
  --luna-glow:  #8ea2ff;  /* faint cold glow, used for lines and focus only */
  --luna-haze:  #151821;
  /* Type */
  --display: "Instrument Serif", Georgia, serif;   /* changed 2026-10-26 per owner feedback; sister of the live site's Instrument Sans */
  --body:    "Geist", system-ui, sans-serif;
  --mono:    "Geist Mono", ui-monospace, monospace;   /* prices, counts, "coordinates" */
  /* Motion */
  --ease-out: cubic-bezier(.16, 1, .3, 1);
  --ease-inout: cubic-bezier(.65, 0, .35, 1);
  --t-fast: 240ms; --t-base: 600ms; --t-slow: 1100ms;
}
```
The active sky sets `--bg / --ink / --metal / --haze` on `<html data-sky="sol|luna">`. Components use only these four, so every section works in both skies.

**Logo:** keep the existing script "kk" with the spaced wordmark (`assets/web/brand/logo-1.webp`). Invert it for Luna. Never redraw it.

## 3. Motion principles

- **Slow and luxurious.** Reveals take 600–1100 ms on `--ease-out`. Nothing bounces.
- **One hero moment per page.** Everything else is a quiet reveal.
- **Animate inner wrappers for entrances and outer wrappers for scroll scrub.** Never both on the same element.
- **Phones:** no pinned horizontal travel below 768 px. Use swipe rails with scroll-snap instead.
- **`prefers-reduced-motion`:** no scrub, no parallax, no eclipse. Swap sky with a 200 ms crossfade.
- **Stack:** GSAP + ScrollTrigger, Lenis on desktop only, View Transitions API for page changes (≤ 400 ms).

## 4. Signature moments

1. **The Eclipse** (home hero, and the sky toggle everywhere). Scrolling the hero slides a moon disc over a sun disc and the interface flips from Solaris to Luna. The nav toggle triggers the same transition.
2. **Two Skies chapters** (home). Two pinned scroll chapters. Solaris pieces rise into warm light, then Luna pieces surface from darkness. Each piece is a real product with its price.
3. **Light sweep on metal** (product cards, PDP). A soft specular highlight follows the cursor, or the phone's tilt, across product photos. CSS mask only, no WebGL.
4. **Kinetic wordmarks.** LUNA and SOLARIS set in huge variable Bodoni whose weight and optical size breathe with scroll.
5. **Founder's Note as constellation.** The real quote reveals word by word while faint star points connect behind it.
6. **Orbit rail** (New Arrivals). A horizontal rail of real products. Cards on desktop tilt slightly as they pass centre; phones get a native snap rail.
7. **Wear it with.** On the PDP, pairings from the same sky, because the founder's line is "made to be mixed, layered".
8. **Sticky add-to-bag on mobile.** UI only in the preview.

## 5. Pages

### Home
| # | Section | Content (source) | Motion |
|---|---|---|---|
| 1 | Floating nav pill | Logo, Solaris · Luna · Earrings · Necklaces · Rings · Bangles (`navigation.json`), sky toggle, bag | Glass blur over content; morphs on scroll |
| 2 | Hero: The Eclipse | Headline "Welcome to Jewelry *La La Land*" (verified tagline) with Shop Solaris / Shop Luna; round eclipse: Eos Choker portrait (sun) and Estelle Choker portrait (moon), both looking into camera with the jewellery in frame | Scroll slides the moon portrait over the sun portrait inside one circle, the corona flares, the sky turns to Luna |
| 3 | Manifesto line | One sentence from the Founder's Note, verbatim | Word-rise |
| 4 | Solaris chapter | 4–6 Solaris pieces with names and prices (`products.json`) | Pinned rise into warm light (desktop); stacked reveal (mobile) |
| 5 | Luna chapter | 4–6 Luna pieces | Surface from darkness |
| 6 | Orbit rail: New Arrivals | New Arrivals collection, real prices | Orbit tilt, snap |
| 7 | Category portals | Earrings 17 · Necklaces 10 · Rings 4 · Bangles 5 (live counts) | Hover light sweep |
| 8 | Founder's Note | Full quote and signature, verbatim | Constellation reveal |
| 9 | Shop the look | 2–3 model portraits with tagged real products | Hotspots appear on view |
| 10 | Promise band | Ships across India in 7–10 working days · Free repairs for 6 months · Prepaid, secure payments (FAQ and shipping pages) | Static, calm |
| 11 | Footer | Policies, contact phone and email as listed on the site, Instagram | — |

### Collection (Luna)
- Sky locked to Luna. Header has the kinetic **LUNA** wordmark, the piece count (22), and a thin moon-phase line that fills as you scroll.
- Filter chips: category (from product_type) and price bands from real prices. They actually filter, client-side.
- Grid: 2 columns on mobile, 4 on desktop. Every 7th tile is a full-width editorial portrait. Cards use light sweep, a second image on hover, and name plus price in mono.
- Footer CTA: "Cross into Solaris →" plays the eclipse into the Solaris collection.

### Product (Medusa)
- Gallery: all 5 images in a vertical scroll-snap. Sticky on desktop, swipe on mobile, tap to zoom.
- Panel: name in display type, "Solaris · Earring", ₹4,350, the real description, then details (brass, gold and silver plating, faux pearl accents, one size), all verbatim from `products.json`.
- Accordions: **Shipping** (dispatched in 7–10 working days), **Returns** (final sale; damaged items exchanged if reported within 24–48 hours with an unboxing video), **Care** (FAQ text), **Free repairs for 6 months**. Never hide the no-returns policy.
- "Wear it with": 4 pieces from Solaris.
- Mobile: sticky add-to-bag bar. Variant UI only.

## 6. Facts and gaps

- Use only `source/` facts. Unknowns become visible placeholders such as `[Founder story — needs client input]`.
- "Welcome to Jewelry La La Land" is **verified**: it is the live site's announcement bar (screenshot `audit/before/home-desktop.png`, 2026-10-25). The crawler skips header text, which is why it is missing from `content/home.md`. Safe to use as the hero line or announcement.
- The live site also opens with an email popup ("Oh you're here. I like you already"). Its voice is playful and first-person, so keep that tone in microcopy.
- No reviews or testimonials exist in public data. Don't add any.
- Mythology notes such as "Named after the Greek Titaness of light" are editorial, not brand claims. Only add them if the client confirms the naming intent; until then, mark them `[confirm]`.

## 7. Tech

Vite with vanilla JS. Sections live in `preview/src/sections/<name>/` as `section.html + section.css + section.js`, mirroring Shopify Online Store 2.0 sections so they port to Liquid later. Data is loaded from `../source/products.json` at build time. Images come from `../source/assets/web/`.

**Targets:**
- Mobile Lighthouse: performance ≥ 85, accessibility ≥ 95.
- No horizontal overflow.
- Works in Safari, Chrome and Firefox.


## Revision log
- **2026-10-26, owner feedback:** The stacked Bodoni "Kritika Khurana Jewels" wordmark and the circular, overlapping ear-crop portraits made a weak first impression.
  - The display face is now Instrument Serif.
  - The hero headline is now a single sentence.
  - The hero is now the two-portrait diptych with a graphic eclipse.
  - The Solaris feature portrait is now the Theia Choker.
  - The necklace category tile is now Phe.
- **2026-10-26, second owner note:** The owner likes the round eclipse transition, where the photo changes and the site turns dark. The diptych is reverted. The round eclipse stays, using the Eos Choker and Estelle Choker portraits.
