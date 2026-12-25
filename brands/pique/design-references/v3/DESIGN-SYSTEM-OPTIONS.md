# Pique V3 — Step 5: design system options (3)

> **Status: owner picked A. New Leaf** (2026-11-15). Locked as the V3 design system; green leaf logo (fern → sprout tone shift).
> **Owner addition (2026-11-15):** the hero must be animated AND include a **phone** showing the product, "best of the 2 references (CreatorFlow's phone DM thread + Inrō's chat hero), an advanced version". This overrides the V2 rule "no phone mock beside the headline" for V3. Hero spec: `HERO-SPEC.md` (stage 5b, for owner approval before the full build).
> Open: 3 AI portraits for audience tabs (quoted ~6 credits, max 12) — not yet approved, do not generate.
> Serves the **approved** `PAGE-PLAN.md` (operable keyword hero, By hand ↔ With Pique toggle, recipe cards, auto tabs, audience tabs, safety cards, plans, FAQ, waitlist sheet, phone sticky bar). Structure is fixed; only colour, type and component skin change between options.
> Machine-readable twin (the live preview page renders from it): `design-options.json`.
> Every contrast ratio and colour distance below was computed (WCAG 2.x relative luminance; CIEDE2000 ΔE; OKLCH hue). Every font param was fetched from the Google Fonts CSS2 API and its latin woff2 measured on 2026-11-15.

---

## 0. What each option must stay away from (measured)

| Source | Colours (from `capture/report.json` / earlier directions) | Fonts | OKLCH hue |
|---|---|---|---|
| **CreatorFlow** | lime `#D1FE17` (btn gradient `#E0FF66 → #BFE80A`), ink `#141414`, paper `#F4F4F5`, IG blue `#3797F0` | General Sans Headline + Geist | lime 122° |
| **Inrō** | ink `#060404`, white, surface `#F5F5F4`, blue `#006EEE` (text `#0050AD`), card yellow `#FAC739`, green `#008560`, purple `#553696` | system-ui | blue 258° · yellow 88° · green 165° · purple 294° |
| **V1** (rejected) | near-black `#0A0E0F` + lime `#C6F36B` | Urbanist + Figtree | lime 125° |
| **V2** (built) | paper `#F6F4EE` + ink `#121411` + lime highlighter `#C6F36B`, leaf `#3B6E1C` | Bricolage Grotesque + Instrument Sans | lime 125° |
| V2 unpicked concepts | cobalt `#2B3AF5` + sunflower `#FFC93C`; cream `#FBF6EF` + tomato `#FF4A1C` | Archivo / Schibsted; Fraunces / Geist | — |
| Banned looks | warm cream + serif + terracotta · near-black + acid green · purple→blue gradient on white · Inter / Space Grotesk · everything centred | | |

**Shared rules for all three options:** white page (bright-first, no dark sections except small toasts) · left-aligned split layouts, nothing centred by default · one accent = "matched / DM sent", never a button or decoration · primary button is always the ink colour · body ≥ 16 px, nothing under 14 px · every button ≥ 48 px, every chip / tab / field ≥ 44 px · inputs 16 px (no iOS zoom) · fonts self-hosted woff2, latin subset, `font-display: swap` + `size-adjust` fallbacks, display file preloaded.

---

## 1. The three options at a glance

| | **A. New Leaf** | **B. Ping** ★ recommended | **C. Receipts** |
|---|---|---|---|
| Idea | The leaf grows up: white + cool mint, pine ink, one spearmint "sprout" on every answered comment | Pique is the ping of interest: a hot-pink notification badge lands on every answered comment, in loud wide type | Every comment gets a receipt: a precise indigo ledger, each answered comment stamped in marigold, a tally that counts |
| Brand hinge | Leaf logo (`visual.logo`) + "growth" (`headline`) | The name (to pique = a sharp prick of interest) + `how_it_works[1]` "instantly" | `problem[3]` visibility + `why_it_wins[2]` tracks results + Campaign Snapshot (`ui_mock`) |
| Palette | `#FFFFFF` `#EDF6F0` `#0C2A20` `#4A6158` `#CFE0D6` **`#3BDE8E`** `#05683F` `#8A5300` | `#FFFFFF` `#FFEFF5` `#25091D` `#6A5162` `#F0D5E2` **`#FF2E93`** `#B5125C` `#4A9A1E` | `#FFFFFF` `#E9EFF9` `#111733` `#4A5370` `#D8DFEA` **`#FF8C00`** `#FFEAD1` `#00666E` |
| Display / body / mono | Funnel Display / Funnel Sans / Fragment Mono | Anybody (wide) / Familjen Grotesk / — | Sofia Sans Extra Condensed / Host Grotesk / Azeret Mono |
| Font budget (latin woff2) | **47 KB** | **73 KB** | **83 KB** |
| Accent = "DM sent" | Spearmint bar grows from the row's left edge + "✓ DM sent" pill | Pink ping badge pops on the bubble, bubble edge turns pink | Marigold "✓ DM SENT" stamp + row bar, tally ticks |
| Logo | Green leaf, fern → sprout tone (light sign-off) | Green leaf, darkened brief green `#4A9A1E` (light sign-off) | Mono indigo leaf (**sign-off required**) |
| Feel | Calm, fresh, trustworthy | Loud, social, phone-native | Precise, data-proud, editorial |
| Main risk | Reads as "green again" next to V2 | Can read consumer / Instagram look-alike | Drops the green; orange near HubSpot |

### Distance from rivals and from V1/V2 (CIEDE2000 ΔE of the accent; > 10 = clearly different, > 20 = unrelated)

| Accent | CF lime | Inrō blue | Inrō yellow | Inrō green | Inrō purple | V1/V2 lime | V2-C tomato | Nearest overall |
|---|---|---|---|---|---|---|---|---|
| A sprout `#3BDE8E` (157°) | 24.3 | 56.9 | 36.7 | 26.3 | 66.9 | **18.6** | 71.9 | V2 lime 18.6 (mint vs lime) |
| B ping `#FF2E93` (358°) | 86.0 | 39.8 | 62.4 | 76.4 | 35.1 | 81.0 | 30.1 | HubSpot coral 27.3 |
| C signal `#FF8C00` (58°) | 44.9 | 58.8 | 20.2 | 52.1 | 64.9 | 44.0 | **19.6** | HubSpot 17.9 |

Between options: A–B 88.9 · A–C 53.9 · B–C 46.6 (three clearly different hue families: green 157°, pink 358°, orange 58°).
Secondary colours checked too: A fern `#05683F` vs Inrō green ΔE 10.5 · B leaf `#4A9A1E` vs Inrō green 18.1 · C gap teal `#00666E` vs Inrō green 20.1. Two first-draft colours were moved because they landed within ΔE 6 of Inrō (B leaf `#14834A`, C gap plum `#6A2E8F`). Near-white tints (mist, blush, wash) sit ΔE 4.6–9.7 from CF / V2 paper, as all near-whites do; the difference is temperature (A cool mint, B cool pink, C cool blue vs V2's warm paper).

---

## 2. Option A — New Leaf

**Idea.** The leaf grows up: crisp white and cool mint, pine ink, and one spearmint "sprout" that marks every comment Pique has answered.
**Why it fits Pique.** Keeps the one brand asset that exists (green leaf, `brand.json visual.logo`) and the headline's last word, "growth" (`headline`), but moves green from acid lime (CreatorFlow, V1, V2) to a cool spearmint on white. Reads like a tool a creator can safely connect her Instagram to (the #1 category fear, PAGE-PLAN #7).

### Colours
| Token | Hex | Role |
|---|---|---|
| `page` | `#FFFFFF` | Page background |
| `mist` | `#EDF6F0` | Section tint, comment window, toggle track |
| `ink` | `#0C2A20` | Pine ink: text, primary button, toasts |
| `ink-soft` | `#4A6158` | Secondary copy, unmatched comments, input/chip borders |
| `line` | `#CFE0D6` | Hairlines, card borders (decorative) |
| **`sprout`** | **`#3BDE8E`** | **MATCH / DM SENT only**, fill behind ink |
| `fern` | `#05683F` | Links, step numerals, focus ring, logo leaf base |
| `needs` | `#8A5300` | `[needs client input]` on `#FFF4E0` |

| Pair | Ratio | Use | Pass |
|---|---|---|---|
| ink / page | 15.35 | body, headings | AAA |
| ink / mist | 13.92 | text in tinted sections | AAA |
| ink-soft / page | 6.68 | secondary copy, placeholder, borders | AA |
| ink-soft / mist | 6.06 | unmatched comments | AA |
| fern / page | 6.87 | links | AA |
| fern / mist | 6.23 | links in tint | AA |
| white / ink | 15.35 | primary button, toast | AAA |
| white / fern | 6.87 | button hover | AA |
| ink / sprout | 8.79 | active chip, "DM sent" pill, keyword mark | AAA |
| ink / match tint `#DDF8EA` | 13.67 | matched comment | AAA |
| sprout / ink | 8.79 | toast dot | — |
| needs / `#FFF4E0` | 5.81 | gap placeholder | AA |
| sprout / page | **1.75** | **never alone**: always behind ink with ✓ + words | rule |

### Type (Funnel Display 500–800 + Funnel Sans 400–600 + Fragment Mono 400 · 17 + 16 + 14 = **47 KB**)
Fallback: `"Funnel Display", "Funnel Display Fallback", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif` (mono: `ui-monospace, "SF Mono", Menlo, Consolas, monospace`).

| Style | Desktop px / lh / wt | Phone px / lh / wt | Family, tracking |
|---|---|---|---|
| H1 | 76 / 1.0 / 750 | 40 / 1.0 / 750 | Display, −0.03em |
| H2 | 52 / 1.05 / 700 | 34 / 1.06 / 700 | Display, −0.02em |
| H3 | 26 / 1.2 / 650 | 22 / 1.2 / 650 | Display |
| Body | 18 / 1.55 / 400 | 16 / 1.5 / 400 | Funnel Sans |
| Small | 15 / 1.45 / 500 | 14 / 1.4 / 500 | Funnel Sans |
| Keywords, handles, SAMPLE | 15 / 1 / 400 | 14–15 / 1 / 400 | Fragment Mono, uppercase, +0.06em |

**Shape.** Radius 8 / 14 / 22 / pill · spacing 4-8-12-16-24-32-48-64-96-128 · section padding `clamp(64px, 8vw, 128px)` · border `1px solid #CFE0D6` · shadow card `0 1px 2px rgb(12 42 32/.06), 0 12px 32px -16px rgb(12 42 32/.22)`.

### Components
| Component | Spec |
|---|---|
| Primary button | bg `#0C2A20`, fg `#FFF`, pill, 52 px, Funnel Sans 600 17 px, small sprout leaf glyph left; hover bg fern; focus `0 0 0 3px #FFF, 0 0 0 5px #05683F` |
| Text link | fern 600, 2 px sprout underline offset 5 px, 44 px tap area |
| Keyword chip idle / active | idle: white, ink text, 1.5 px ink-soft border, pill, 44 px, Fragment Mono 15 px caps · active: sprout bg, ink text, 1.5 px ink border, "✓ GUIDE" |
| Comment row idle / matched | idle: white card, 1 px line, 14 px radius, ink-soft text, mono handle in ink · matched: tint `#DDF8EA`, sprout border, 4 px sprout left bar (inset shadow), keyword marked sprout, pill "✓ DM sent" (sprout bg, ink) |
| DM toast | pine bg, white 600 14 px, 14 px radius, sprout dot, "DM sent · @handle" |
| Toggle (By hand ↔ With Pique) | mist track, 1.5 px ink-soft border, pill, 48 px; pine thumb, white label |
| Tab idle / active / progress | idle: ink-soft text, line border, 14 px radius · active: white, 1.5 px ink border, fern numeral · progress: 3 px fern on line (fern, not sprout: sprout means sent) |
| Card | white, 1 px line, 22 px radius, 24 px padding, card shadow |
| Input + email sheet | white, 1.5 px ink-soft border, 14 px radius, 52 px, 16 px text · sheet: white, `22px 22px 0 0`, scrim `rgb(12 42 32/.40)`, safe-area padding |
| SAMPLE tag | mist bg, ink-soft text, 1 px dashed ink-soft, 6 px radius, Fragment Mono 14 px caps |
| `[needs client input]` | `#FFF4E0` bg, `#8A5300` text, 1.5 px dashed amber, 8 px radius |

**Motion feel.** Grow, don't bounce: `cubic-bezier(.22,1,.36,1)`, 180 / 320 / 600 ms; a match = sprout bar scales in from the left, then the pill fades up, 40 ms stagger, wave ≤ 280 ms.
**Hero in this system.** White page; left 45 %: mono eyebrow, pine H1, subhead, field, mono chips, pine pill CTA. Right 55 %: a mist comment window. Tap GUIDE: each match grows a spearmint bar from its left edge and flips to "✓ DM sent"; pine toasts stack bottom-right.
**Logo.** Keep the green leaf; fill fern → sprout (`#05683F → #3BDE8E`) instead of the brief's lime (1.3:1 on white); wordmark pine. Sign-off: **light** (tone only, same shape, same hue family).
**Risk.** "Green again": may read as a V2 cousin despite no lime anywhere; mint + white is common in fintech/health and green beside DMs can recall WhatsApp; sprout is 1.75:1 on white so it must never stand alone.

---

## 3. Option B — Ping ★

**Idea.** Pique is the ping of interest: one hot-pink notification badge lands on every comment Pique answers, on a bright white page set in loud, wide type.
**Why it fits Pique.** The name is the concept (to pique = a sharp prick of interest), and the audience lives inside Instagram's notification moment on a phone. A pink ping is the most phone-native way to say "someone was just answered" (`how_it_works[1]` "…instantly"). No rival, no earlier Pique version and no banned AI look uses pink; the green leaf stays as its complement.

### Colours
| Token | Hex | Role |
|---|---|---|
| `page` | `#FFFFFF` | Page background |
| `blush` | `#FFEFF5` | Section tint, comment window, toggle track (cool pink, not cream) |
| `ink` | `#25091D` | Aubergine ink: text, primary button, toasts |
| `ink-soft` | `#6A5162` | Secondary copy, unmatched comments, input/chip borders |
| `line` | `#F0D5E2` | Hairlines, card borders (decorative) |
| **`ping`** | **`#FF2E93`** | **MATCH / DM SENT only**: badge dot, fill behind ink |
| `berry` | `#B5125C` | Links, focus ring, button hover, SAMPLE tag text |
| `leaf` | `#4A9A1E` | Logo leaf only |

| Pair | Ratio | Use | Pass |
|---|---|---|---|
| ink / page | 18.49 | body, headings | AAA |
| ink / blush | 16.66 | text in tint | AAA |
| ink-soft / page | 7.08 | secondary, placeholder, borders | AAA |
| ink-soft / blush | 6.38 | unmatched comments | AA |
| berry / page | 6.55 | links, SAMPLE tag | AA |
| berry / blush | 5.90 | links in tint | AA |
| white / ink | 18.49 | primary button, toast | AAA |
| white / berry | 6.55 | button hover | AA |
| ink / ping | 5.34 | active chip, badge ✓, keyword mark | AA |
| ink / match tint `#FFE0EE` | 15.10 | matched bubble | AAA |
| ping / ink | 5.34 | toast dot | — |
| ping / page | 3.46 | badge as a graphic (≥ 3:1 non-text) | AA-UI |
| leaf / page | 3.54 | logo graphic | AA-UI |
| needs `#7A4F00` / `#FFF3D6` | 6.46 | gap placeholder | AA |

### Type (Anybody wdth 75–150, wght 500–900 + Familjen Grotesk 400–700 · 55 + 18 = **73 KB**)
Fallback: `"Anybody", "Anybody Fallback", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`. Width is set statically per style (`font-stretch`), never animated.

| Style | Desktop px / lh / wt / width | Phone px / lh / wt / width | Family |
|---|---|---|---|
| H1 | 80 / 0.96 / 850 / 125 % | 40 / 1.0 / 850 / 112 % | Anybody, −0.02em |
| H2 | 54 / 1.0 / 800 / 115 % | 32 / 1.05 / 800 / 108 % | Anybody |
| H3 | 26 / 1.15 / 700 / 100 % | 21 / 1.2 / 700 / 100 % | Anybody |
| Body | 18 / 1.55 / 400 | 16 / 1.5 / 400 | Familjen Grotesk |
| Small | 15 / 1.45 / 500 | 14 / 1.4 / 500 | Familjen Grotesk |
| Chips, SAMPLE, counters | 14–15 / 1 / 700 / 110–120 % | same | Anybody caps (counters at 75 % width, tabular) |

**Shape.** Radius 10 / 18 / 28 / pill + speech bubble `18px 18px 18px 6px` · spacing 4-8-12-16-24-32-48-72-112 · section padding `clamp(72px, 9vw, 136px)` · border `1.5px solid #F0D5E2` · shadow card `0 1px 2px rgb(37 9 29/.06), 0 14px 34px -18px rgb(37 9 29/.28)`.

### Components
| Component | Spec |
|---|---|
| Primary button | bg `#25091D`, fg `#FFF`, pill, 54 px, Anybody 800 17 px at 110 %; hover bg berry; focus ring berry |
| Text link | berry 600, 2 px ping underline offset 5 px, 44 px tap area |
| Keyword chip idle / active | idle: white, ink, 1.5 px ink-soft border, pill, 44 px, Anybody 700 15 px caps at 120 % · active: ping bg, ink text, 1.5 px ink border |
| Comment row idle / matched | idle: white speech bubble `18px 18px 18px 6px`, 1.5 px line, ink-soft text, handle 600 ink · matched: tint `#FFE0EE`, 1.5 px ping edge, 22 px ping badge with ink ✓ pinned top-right (−8 px), "DM sent" 600 ink, keyword marked ping |
| DM toast | aubergine bg, white 600 14 px, 18 px radius, ping dot, "DM sent · @handle" (a phone notification) |
| Toggle | blush track, 1.5 px ink-soft border, pill, 48 px; aubergine thumb, white Anybody label |
| Tab idle / active / progress | idle: white pill, line border, ink-soft · active: aubergine pill, white text · progress: 3 px berry on line (berry, not ping) |
| Card | white, 1.5 px line, 28 px radius, 26 px padding, card shadow |
| Input + email sheet | white, 1.5 px ink-soft border, 18 px radius, 54 px, 16 px Familjen · sheet: white, `28px 28px 0 0`, scrim `rgb(37 9 29/.42)` |
| SAMPLE tag | white, berry text, 1.5 px dashed berry, pill, Anybody 700 14 px caps at 110 % (a sticker) |
| `[needs client input]` | `#FFF3D6` bg, `#7A4F00` text, 1.5 px dashed amber, 10 px radius |

**Motion feel.** Pop, then settle: badges scale .6 → 1 with a small overshoot `cubic-bezier(.34,1.56,.64,1)` in 260 ms; state 160 ms, rows/toasts 300 ms, sections 520 ms `cubic-bezier(.16,1,.3,1)`; matches pop top-to-bottom 50 ms apart, wave ≤ 300 ms.
**Hero in this system.** White page; left 45 %: a wide aubergine H1 that owns the screen, subhead, field, wide pill chips, aubergine CTA. Right 55 %: a blush window of comment bubbles. Tap GUIDE: each match pops a pink ping badge and its bubble edge turns pink; aubergine "DM sent" notifications slide up. On phone the badges land inside the 4-row window, no extra height.
**Logo.** Keep the green leaf, darkened from the brief's `#9FE03A` to `#4A9A1E` (3.54:1 on white): the only green on the page, the complement to pink. Wordmark aubergine. Sign-off: **light**. Alternative (sign-off required): leaf in ping pink.
**Risk.** Pink can read consumer, beauty or "Instagram look-alike" instead of a SaaS a creator trusts with her account; wide type is loud and must stay in headings, chips and the CTA; pink + green can look like a fruit brand if the leaf is used larger than logo size.

---

## 4. Option C — Receipts

**Idea.** Every comment gets a receipt: a bright, precise ledger in indigo ink where each answered comment is stamped in marigold and the tally keeps count.
**Why it fits Pique.** Owns the brand's sharpest difference, outcomes: `problem[3]` "There is little visibility into what content actually converts.", `why_it_wins[2]` "Tracks what engagement actually drives business results", feature "Campaign analytics", and the brief's Campaign Snapshot. Neither rival leads with tracking. Tall condensed numerals make the SAMPLE counters (1,248 · 1,103 · 312 · 189) the system's hero type.

### Colours
| Token | Hex | Role |
|---|---|---|
| `page` | `#FFFFFF` | Page background |
| `wash` | `#E9EFF9` | Cool tint, ledger grid, toggle track |
| `ink` | `#111733` | Indigo ink: text, primary button |
| `ink-soft` | `#4A5370` | Secondary copy, unmatched rows, input/chip borders |
| `line` | `#D8DFEA` | Dashed ledger rules, card borders (decorative) |
| **`signal`** | **`#FF8C00`** | **MATCH / DM SENT only**: stamp + row bar, fill behind ink |
| `signal-tint` | `#FFEAD1` | Matched row background |
| `needs` | `#00666E` | `[needs client input]` on `#E2F4F4` |

| Pair | Ratio | Use | Pass |
|---|---|---|---|
| ink / page | 17.59 | body, headings | AAA |
| ink / wash | 15.22 | text in tint | AAA |
| ink-soft / page | 7.60 | secondary, placeholder, borders | AAA |
| ink-soft / wash | 6.58 | unmatched rows on grid | AA |
| white / ink | 17.59 | primary button | AAA |
| white / hover `#2A3366` | 11.91 | button hover | AAA |
| ink / signal | 7.54 | active chip, stamp, keyword mark | AAA |
| ink / signal-tint | 15.02 | matched row | AAA |
| ink-soft / signal-tint | 6.49 | matched row meta | AA |
| needs / `#E2F4F4` | 5.91 | gap placeholder | AA |
| signal / page | **2.33** | **never text, never alone**: always ink ✓ + "DM SENT" | rule |

### Type (Sofia Sans Extra Condensed 600–900 + Host Grotesk 400–700 + Azeret Mono 400–600 · 39 + 19 + 25 = **83 KB**)
Fallback display: `"Sofia Sans Extra Condensed", "Sofia Condensed Fallback", "Arial Narrow", ui-sans-serif, system-ui, sans-serif`.

| Style | Desktop px / lh / wt | Phone px / lh / wt | Family |
|---|---|---|---|
| H1 | 108 / 0.92 / 800 | 46 / 0.92 / 800 | Sofia Sans Extra Condensed, −0.01em |
| H2 | 68 / 0.95 / 800 | 40 / 0.95 / 800 | Sofia Sans Extra Condensed |
| H3 | 24 / 1.2 / 600 | 20 / 1.25 / 600 | Host Grotesk |
| Body | 18 / 1.55 / 400 | 16 / 1.5 / 400 | Host Grotesk |
| Small | 15 / 1.45 / 500 | 14 / 1.4 / 500 | Host Grotesk |
| Keywords, handles, stamps, tallies | 14–15 / 1 / 500–600 | same | Azeret Mono caps, tabular |

Phone H1 at 46 px × 3 lines ≈ 127 px (plan budget ~120 px; the builder confirms with `cro-probe`, can drop to 44 px).

**Shape.** Radius 4 / 8 / 12 / pill (paper-ticket tight) · spacing 4-8-16-24-32-48-64-96-128 · section padding `clamp(64px, 8vw, 120px)` · border `1px solid #D8DFEA`, ledger rules `1px dashed #D8DFEA` · shadow card `0 1px 0 #D8DFEA, 0 18px 40px -24px rgb(17 23 51/.30)`.

### Components
| Component | Spec |
|---|---|
| Primary button | bg `#111733`, fg `#FFF`, 8 px radius, 52 px, Host Grotesk 600 17 px; hover `#2A3366`; focus ring ink |
| Text link | ink 600, 2 px marigold underline offset 5 px, 44 px tap area |
| Keyword chip idle / active | idle: white, ink, 1.5 px ink-soft border, 6 px radius, 44 px, Azeret Mono 500 15 px caps · active: marigold bg, ink text, 1.5 px ink border |
| Comment row idle / matched | idle: ledger line, no card, dashed bottom rule, ink-soft text, mono handle ink · matched: `#FFEAD1` row, 4 px marigold left bar, keyword marked marigold, stamp "✓ DM SENT" (marigold bg, ink Azeret 600 14 px, 4 px radius, `rotate(-2deg)`) |
| DM toast | a receipt slip: white, 1 px ink border, 4 px radius, perforated top edge, Azeret 500 14 px, marigold dot, "DM SENT · @handle" |
| Toggle | wash track, 1.5 px ink-soft border, 8 px radius, 48 px; ink thumb (6 px radius), white label |
| Tab idle / active / progress | idle: top rule line, ink-soft, mono numeral "01" · active: 3 px ink top rule, ink text · progress: 3 px ink on line (ink, not marigold) |
| Card | white, 1 px line, 12 px radius, 24 px padding |
| Input + email sheet | white, 1.5 px ink-soft border, 8 px radius, 52 px, 16 px Host Grotesk · sheet: white, `12px 12px 0 0`, scrim `rgb(17 23 51/.42)` |
| SAMPLE tag | wash bg, ink-soft text, 1 px dashed ink-soft, 4 px radius, Azeret 500 14 px caps |
| `[needs client input]` | `#E2F4F4` bg, `#00666E` text, 1.5 px dashed teal, Azeret 14 px |

**Motion feel.** Print, don't float: `cubic-bezier(.2,.8,.2,1)`, 140 / 260 / 480 ms; matched rows print top-to-bottom 35 ms apart, each stamp lands 1.08 → 1 in 120 ms with no bounce; tallies tick in tabular mono.
**Hero in this system.** White page with a faint wash grid; left 45 %: a tall condensed indigo H1, subhead, field, mono chips, indigo CTA. Right 55 %: a comment ledger under a running tally "Replied 0 of 12". Tap GUIDE: rows print marigold "✓ DM SENT" stamps top-to-bottom, the tally ticks, toasts arrive as perforated receipt slips.
**Logo.** Mono: leaf + wordmark in indigo `#111733`, so marigold stays the only colour signal. Sign-off: **required** (removes the green from the mark). Fallback: leaf in fern `#05683F` at logo size only.
**Risk.** Least brand continuity (drops the green); orange on white sits near HubSpot (ΔE 17.9) and can feel "B2B dashboard" rather than creator-warm; condensed type tips into sports/news if used outside headings and numerals; heaviest font budget (83 KB, still under 95).

---

## 5. Contrast check summary

| | Text pairs checked | Lowest body-text ratio | Accent alone on white | Buttons | Min text |
|---|---|---|---|---|---|
| A New Leaf | 12 | 5.81 (gap amber) | sprout 1.75: fill only, never alone | 52 px | 14 px |
| B Ping | 14 | 5.34 (ink on ping) | ping 3.46: passes 3:1 as a badge graphic | 54 px | 14 px |
| C Receipts | 11 | 5.91 (gap teal) | marigold 2.33: fill only, never alone | 52 px | 14 px |

All body-text pairs ≥ 4.5:1 (most ≥ 6:1). All input and chip borders use `ink-soft` (≥ 6:1, above the 3:1 non-text rule). In every option "matched" is carried by an ink ✓ plus the words "DM sent", never by colour alone (WCAG 1.4.1).

---

## 6. Recommendation: **B. Ping**

- **Most distinct, by measurement.** Pink sits ΔE 27–86 from every rival and every earlier Pique colour (nearest is HubSpot coral at 27.3, which is not in the category). A stays within 18.6 of the lime the owner has already seen twice; C sits within 20 of V2-C's tomato and Inrō's yellow.
- **Best "DM sent" signal on a phone.** A pink badge popping on a comment is the Instagram notification instinct the audience already has. It reads in the 4-row phone comment window without extra height and needs no explanation, which is what the operable hero must prove in under a second.
- **Keeps the brand, changes the world.** The green leaf survives untouched in shape and hue family (light sign-off only), while the page around it is unmistakably new versus V1 (dark + lime) and V2 (paper + lime highlighter). Wide Anybody display gives the kinetic type the hero needs; 73 KB is inside budget.

Fallback if pink feels too consumer for the owner: **A. New Leaf** (lowest risk, smallest fonts, closest to the brand mark).

## 7. Owner decisions

| # | Decision | Options (recommended first) |
|---|---|---|
| 1 | Which system | **B. Ping** · A. New Leaf · C. Receipts |
| 2 | Logo colour in the chosen system | Keep the green leaf, tone-adjusted for white (A, B) · mono ink leaf (C) · leaf in the accent colour (any; needs client sign-off) |
| 3 | Preview before choosing | Render all 3 from `design-options.json` on one compare page (no cost) · decide from this document |
