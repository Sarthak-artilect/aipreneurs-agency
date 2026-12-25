# Sarkar — Design Direction: **One Man. Every Piece.**

> Status: approved, 2026-10-26 (Sarthak). Concept: One Man. Every Piece.
> Every agent building this site reads this file first. It is locked: changes go through the owner.
> Facts come only from `../source/`. Research: `../research/fragrance-references.md` (category) and `../research/founder-bhuvan-bam.md` (founder, source IDs S1–S21). Audit: `../audit/report/SUMMARY.md`.
> Quality bar: `Revamp-Engine/library/benchmarks/kk/` (Two Skies). This direction must be at least that bold.

> **Owner approval (Sarthak, 2026-10-26): concept "One Man. Every Piece." approved, with these decisions (all applied):**
> 1. **Hero headline:** the brand's line **"Power isn't inherited. It's built."** on the site. "One man. Every piece." is the pitch title only.
> 2. **Hero length on phones:** all four squares in full (≈ 240–280 % of screen height; spec: 260svh travel), with a "Skip to The Four" link and a tap-to-jump row of four squares. Fall back to Throne in full + 3 quick hand-offs (≈ 180 %, `data-length="short"`) only if it feels slow at 390 px.
> 3. **No press quotes on the site:** only his verbatim THE IDENTITY text (words-only band, §4.7).
> 4. **Prices mirror the live site**, including the struck compare-at prices.
>
> Earlier owner decisions (2026-10-26), still in force:
> - **Concept: portray Bhuvan Bam himself.** The research's hinge #1 "One man. Every piece." is fused into "Make Your Move". The board, pieces, duo moves, shopping fixes and the three page moments stay; a founder layer is added, led by the home hero.
> - **Prices: mirror the live site**, with the compare-at "was" prices struck through exactly as live. This overrides the earlier "one price, no strike-throughs" plan; the audit's C-1/C-2 price conflicts stay in the audit only.
> - **Bhuvan Bam on home:** his photos + his words, marked "client to confirm". Now carried by the hero (four personas) and the words-only IDENTITY band (§5 home #8).
> - **Guardrails:** no BB Ki Vines character names or likeness, no Taaza Khabar / Dhindora / Rafta Rafta, nothing that mocks him, nothing implying his involvement beyond sourced facts. He is the strategist, not the joke.

## 1. Concept

**One Man. Every Piece.** SARKAR is a chessboard with four kings on it, and one man plays all of them. Bhuvan Bam built his name playing every role himself; here he takes the board's four seats in turn, once as each scent's persona (Throne in black leather, Regal in brown suede, Noble in a burgundy suit, Orion in pale blue), and hands each king to the board. Then the board is the shopper's: every parfum is a piece, every duo is a move, and the store is the board. The home hero **The One & Only** runs that hand-off under your thumb. Each seat opens into his persona, closes onto the piece in his hand, and sets that king on its square. When the fourth king lands, the board folds into The Four with live prices and Add to Cart.

*(Supersedes "Make Your Move", which remains the board and shopping layer of this concept: see the concept table.)*

### The hinge, from evidence
| Evidence | What it says | Source |
|---|---|---|
| "On most days, it would be just me, playing all the characters" · "would have about seven to nine changes" | One man, many roles, many costume changes: his signature craft | `research/founder-bhuvan-bam.md` S11 (MansWorld, 2021), verbatim |
| Building characters with "distinct traits and quirks," and "glasses help me a lot with that." | Personas are built from wardrobe and glasses | S13 (Lenskart release, 2019), verbatim |
| **The brand already shot him as four personas:** Throne: black leather jacket, polka-dot tie, green-tint lenses, grey-blue sky · Regal: brown suede jacket, cable knit, amber-tint lenses, holding the amber bottle at his brow · Noble: burgundy suit and shirt, rose-tint lenses, in a leather chair · Orion: pale-blue striped shirt, sweater over the shoulders, blue-tint round lenses. **Each lens tint matches its bottle** | The concept is already in the brand's own gallery; it only needs staging. Viewed one by one on 2026-10-26 | `source/assets/web/products/{throne,regal,noble,orion}-3.webp` (**client to confirm** use of his likeness) |
| "A king chess piece also became part of the brand identity, drawing on Bam's childhood love for chess." (reported, Storyboard18) | The chess is his, not a design conceit | S4, writer's text, verbatim |
| "The name Sarkar, he explained, was chosen around the idea that everyone is the king or queen of their own journey." (reported) | Why the board ends as the shopper's: every buyer gets a king | S4, writer's text, verbatim |
| All four bottles are **king** silhouettes in four colour codes (Throne black, Regal amber, Noble burgundy, Orion blue) | Four kings, one hand: no queen, rook or pawn lore is needed | `contact-sheet.jpg`, `products/{piece}-1.webp`; S20 |
| "Built for you. The One & Only. - BHUVAN BAM" · "Anyone can raise their voice. Few can raise the standards. Sarkar is for the ones who set it." | His own sign-off becomes the hero's landing line | `content/pages__know-sarkar.md` (THE IDENTITY) |
| Jag Chima (co-founder): "Each expression needed to have its own identity while still feeling like part of the same house." | Four personas, one house: the co-founder's brief for the range | S3, verbatim |
| The duos are named as chess moves: **The King's Move** (handle `the-king-gambit-…`), **The Endgame**, **The Upper Hand**, **The Absolute Shift**, **The Clean Slate** | The catalogue already speaks in moves | `products.json`, `content/collections__shop-all.md` |
| Mood triplets: "ABSOLUTE. DARK. UNRIVALLED." / "ANCIENT. LIQUID. EMPIRE." / "SILENT. SHARP. DISCIPLINED." / "INFINITE. COLD. AMBITIOUS." | Each persona has a voice of three words: ready-made kinetic type | `content/home.md` |
| "Power isn't inherited. It's built." · "Unisex In Spirit. Absolute In Command." | Agency: you *make* the move | `content/home.md` |
| Occasion lines: Orion "Workdays · Morning runs · The everyday"; Noble "Boardrooms · First impressions · Power lunches"; Regal "Weddings · Black-tie · Statement nights"; Throne "Late dinners · Long drives · All Nighters" | Each persona has a role on the board (and feeds "Which piece are you?") | `content/products__{orion,noble,regal,throne}.md` |
| "If I am not associated with Sarkar, the perfume should still stand" (headline) | He wants the product to win on its own, so he opens the site and then hands it to the product | S4 |
| Audit: "The chess idea … is the best story you have, and the site never tells it" | The gap this concept closes | `audit/report/SUMMARY.md` (point 8, H-6) |

**Tone guardrails (from the research risks, §8 of the founder file).** Use the *craft* (one man, every role), never the comedy: no BB Ki Vines character names, catchphrases or likeness; no show titles (Taaza Khabar, Dhindora, Rafta Rafta, Titu Talks); no glasses gag, no split-screen sketch look. The personas are **scent personas** named only by the piece (Throne, Regal, Noble, Orion). Cuts are slow and deliberate; he is shown as the strategist at the board. Only the four brand photos are used, never AI likeness.

### Where the "ahead of the market" feel comes from (research synthesis, `fragrance-references.md`)
| # | Pattern | Seen in (✔ live) | How it shows up here |
|---|---|---|---|
| 1 | Single hero object, scroll-scrubbed | The Watch (SOTD 2026), Aronian | Each king is carried by his hand, then stands alone on its square; type moves on a separate plane |
| 2 | Board grid as the layout system | Aronian (SOTD) | An 8-column hairline board with a–h / 1–8 edge labels organises every page; spec facts sit in square cells |
| 3 | Chaptered worlds, one voice line each | Santioni, Chanel, D&G Velvet | Four personas in the hero, then four piece chapters, each led by its verbatim triplet, each shoppable |
| 4 | Character-word kinetic type | Bleu de Chanel (SplitText) | Triplets break word by word over each persona; Unbounded's weight axis swells as the king is handed over |
| 5 | One silhouette, colour-coded family | Pedestal (SOTD, Shopify) | One king silhouette, four colours; the active piece colour drives the UI accent sitewide (and matches his lens tint) |
| 6 | Stark palette, colour only from the object | Cartier, Aronian, Rahasya | Ivory and ebony squares; every colour on the page comes from a bottle or his persona wardrobe |
| 7 | Quiz → pairing | D&G Velvet, Abel, DedCool | "Which piece are you?" → a piece + its moves (duos) |
| 8 | Duo builder / shoppable moves | DedCool, Abel | "Make a Move": tap two pieces, an arrow is drawn between them, the named duo + its live price appears |
| 9 | App-like shared-element transitions | The Watch, KK precedent | The piece travels from its card into the product page (View Transitions) |

**Not used (research ❌):** game-grade WebGL (Montblanc *The Run* and Santioni stalled on their loaders at 390 px), 600-frame sequences, autoplay 25 MB video, discount-led masstige UI (Bella Vita: compare-at prices are shown as on the live site, but never as "% off" badges or banners).

### Concepts weighed
| | Concept | Hinge (source) | Signature hero moment | Palette direction | Risk / verdict |
|---|---|---|---|---|---|
| **D ✅ chosen** | **One Man. Every Piece.**: one man plays all four kings, then hands the board to you | Everything in A, plus: he plays every role (S11), builds personas with glasses (S13), the chess king is his (S4), and the brand's own four persona photos (`{piece}-3.webp`) | **The One & Only**: four seats light in turn; each opens into his persona, closes onto the bottle in his hand, and sets that king on its square; "The One & Only." lands, then the board folds into The Four with prices + ATC | As A; persona photos keep their own light studio grounds, framed by `--piece-deep` | Likeness and celebrity-merch feel. Mitigation: brand-owned photos only, "client to confirm"; personas named by scent only; he exits the hero and the rest of the site is product-first (his own S4 stance) |
| A (absorbed) | **Make Your Move**: the store is a chessboard, the parfums are pieces, the duos are moves | Chess-piece bottles (`contact-sheet.jpg`), chess-move duo names (`collections__shop-all.md`, handle `the-king-gambit`), "Power isn't inherited. It's built." (`home.md`) | **Set the Board**: the board tilts, the pieces rise out of their squares, the board folds into The Four | Ivory + ebony; colour only from the bottles | **Not rejected, absorbed.** D keeps its board, moves, Make a Move builder and Rank by Rank. **What D changes:** the pieces no longer rise out of the board by themselves; *he* sets each one down, so the brand's most-followed asset (20.6M Instagram, S15) opens the site, and the board finally has a player |
| B ✗ | **Built, Not Inherited**: every scent is built in three ranks | "Power isn't inherited. It's built." (`home.md`) + note tiers THE ENTRY / THE CORE / THE FOUNDATION (`products/orion-5.webp`, `throne-4`, `regal-4`, `noble-4`) | **The Build**: scroll stacks the bottle tier by tier | Stone, glass, liquid colour | Rejected for the site: "ascent / building" is generic and the tier words live only in images. **Kept as the product-page moment** ("Rank by Rank", §4.5) |
| C ✗ | **Four Terrains**: each piece owns a world | Scenes: Throne on black rock (`brand/home-image-3/4.webp`), Orion on a sea rock (`home-image-5/7.webp`) | **The Crossing**: one king; scroll morphs its world | Four full-bleed scene palettes | Rejected: heavy on phones (today's 13–16 s LCP), two of the four scenes are not in `source/assets/`, and terrains say "mood", not SARKAR |
| R2 ✗ | **Built from the inside out**: his journey from a phone in a living room to a fragrance house, as moves (founder research #2) | "SARKAR. Built from the inside out" (S5), "horse in a long race" (S4), bootstrapped (S1, S4) | A timeline board; the king advances one square per life chapter | — | Rejected: turns the store into a biography, which goes against the brand's "not a celebrity label" (S1, S3, S4); needs dates and assets we don't have |
| R3 ✗ | **Every king has a court**: the BB Ki Vines household recast as the four kings (founder research #3) | Character roster (S9, S10), Titu Mama trademark (S17) | A dinner table seen from above becomes a board | — | Rejected: uses trademarked comedy IP and profanity-pun names; reads as parody; banned by the owner's guardrails |

**Why D wins:** it is A's board (the only hinge unique to SARKAR, which also carries the audit's commercial fixes) with a player at it, and the player is the founder doing what made him famous (playing every part) in the brand's own photos. It needs no new shoot, borrows no show IP, and stays light on phones: four stills, CSS board, no video.

## 2. Tokens

Colours sampled with PIL from the brand's own files (5-colour quantise on the bottle body, 2026-10-26); contrast checked by WCAG math. Refero is manual-only (robots-blocked; `library/references/refero/catalog.json` has 0 styles), so the balance check is against the stark object-led palettes in research #3 Cartier, #6 Pedestal, #7 Aronian: one neutral pair, with colour only from the object. The persona photos confirm the mapping: his wardrobe in each shot (black leather, brown suede, burgundy suit, pale blue) sits inside the same four piece families, so no new hues are added.

```css
:root {
  /* Board (surfaces) */
  --ivory:   #F2F0EC;  /* light square: studio white seamless (orion-1 / noble-1 bg #fdfdfd) warmed toward the Legacy Set plinth #e0d6d0 */
  --ebony:   #0B0B0C;  /* dark square: Throne matte black, sampled #0b0b0b (throne-1). 17.3:1 with ivory */
  --stone:   #E4DED6;  /* soft surface: Legacy Set plinth #e4dbd6 (the-legacy-set-4-20ml-1) */
  --studio:  #D2D2D2;  /* studio grey: pack-shot floor and rock-scene sky (home-image-3) */
  --rule:    #8C8580;  /* hairlines and board edge labels on ivory (3.19:1, non-text only) */

  /* The four pieces: body / deep / lit (on ebony). Contrast noted */
  --throne: #3B3B3B; --throne-deep: #0B0B0B; --throne-lit: #C2C2C2;  /* throne-1: 9.84:1 on ivory */
  --regal:  #B7631F; --regal-deep:  #74330F; --regal-lit:  #E0B48A;  /* regal-1 amber glass: fills only on ivory (3.83:1) */
  --regal-ink: #8F4A14;                                               /* Regal text/buttons on ivory: 5.84:1; lit 10.4:1 on ebony */
  --noble:  #6B2F42; --noble-deep:  #300510; --noble-lit:  #C79AA8;  /* noble-1: 8.74:1 on ivory; lit 8.07:1 on ebony */
  --orion:  #2A4866; --orion-deep:  #051528; --orion-lit:  #9DB6D3;  /* orion-1: 8.32:1 on ivory; lit 9.43:1 on ebony */
  --gift-gold: #A77343;  /* Golden Glow box (golden-glow-gift-set-1): gift-set tiles only, never UI */

  /* Type: Google Fonts (self-hosted in production) */
  --display: "Unbounded", "Arial Black", sans-serif;   /* kept from the live site (audit keep #13), now ONE variable file 300–800; wide caps echo the spaced SARKAR wordmark; the wght axis drives the kinetic triplets */
  --body:    "Hanken Grotesk", system-ui, sans-serif;  /* sharp, neutral grotesk for notes, FAQs, policies */
  --mono:    "Martian Mono", ui-monospace, monospace;  /* wide mono that matches Unbounded: prices, was-prices, board labels a–h / 1–8, "4.0 · 967 reviews", ml, hours */

  /* Motion */
  --ease-out:   cubic-bezier(.16, 1, .3, 1);   /* pieces landing */
  --ease-inout: cubic-bezier(.65, 0, .35, 1);  /* board tilt and fold, seat open/close */
  --t-fast: 220ms; --t-base: 560ms; --t-slow: 1000ms;
}

/* Starter surface names (preview/src/styles/tokens.css) */
:root, [data-square="light"] {
  --bg: var(--ivory); --ink: var(--ebony); --haze: var(--stone);
  --metal: var(--piece, var(--throne));   /* the active piece colour, set per section with data-piece */
  --accent-line: var(--rule); --focus: var(--orion);
}
[data-square="dark"] {
  --bg: var(--ebony); --ink: var(--ivory); --haze: #1A1A1B;
  --metal: var(--piece-lit, var(--throne-lit));
  --accent-line: #5E5A57; --focus: var(--orion-lit);
}
[data-piece="throne"] { --piece: var(--throne);    --piece-lit: var(--throne-lit); --piece-deep: var(--throne-deep); }
[data-piece="regal"]  { --piece: var(--regal-ink); --piece-lit: var(--regal-lit);  --piece-deep: var(--regal-deep); }
[data-piece="noble"]  { --piece: var(--noble);     --piece-lit: var(--noble-lit);  --piece-deep: var(--noble-deep); }
[data-piece="orion"]  { --piece: var(--orion);     --piece-lit: var(--orion-lit);  --piece-deep: var(--orion-deep); }
```

| Rule | Why |
|---|---|
| Sections alternate light and dark *squares* (`data-square`), so a long scroll reads as one file of the board | The board is the structure, not a background |
| Colour appears only through `--piece`: chapter fields and persona frames use `--piece-deep`, buttons and focus use `--piece` / `--piece-lit` | "Colour only from the object" (research #6) |
| Unbounded only for display and triplets, max 2 sizes per viewport; prices and counts always in Martian Mono | Restraint (rubric 3) and legible money |
| **Price block (live mirror):** sale price in mono `--ink`; compare-at in mono `--rule` with `text-decoration: line-through` and `<s>` + visually hidden "Regular price"; "Incl. of all taxes" under it. No compare-at shown when it equals the price (Orion ₹1,499 = ₹1,499). No "% off", "Save ₹" or red badges | Mirrors the live site (owner decision), stays premium; screen readers hear both prices |
| The `ताश` card-game look and gold-on-green are retired from the identity; festive sets use `--gift-gold` in a strip only | Audit H-6 |

Google Fonts URL (preview; production self-hosts and preloads Unbounded + Hanken 400, per `LEARNINGS.md` open work #1):
`https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600&family=Martian+Mono:wght@400;500&family=Unbounded:wght@300..800&display=swap`

**Logo:** the real black wordmark `source/assets/web/brand/logo-1.webp` (2000 × 246). Invert with `filter: invert(1)` on dark squares. Never redraw it. "THE ONE & ONLY" stays as the footer sign-off (`home.md`) and is now also the hero's landing line.

**Imagery rules**
| Use | Files | Treatment |
|---|---|---|
| **The four personas (home hero only)** | `throne-3.webp` (1000², 62 KB: leather, grey-blue sky) · `regal-3.webp` (1254², 206 KB: suede, white) · `noble-3.webp` (1080², 119 KB: burgundy suit, white) · `orion-3.webp` (1080², 124 KB: pale blue, light grey) | **Client to confirm** (likeness). Phone: 4:5 crops at 780w, re-encoded **≤ 70 KB each** (Regal needs the hardest squeeze); desktop 1080w ≤ 120 KB. **Never regrade, retouch, mirror or AI-alter his face**; crop and frame only. Each file gets a measured **bottle box** (CSS vars `--bx --by --bw --bh`, % of the crop) used by the hero's close. Approx. on the square source: Throne x 48–100 % · y 2–90 % · Regal x 0–53 % · y 13–76 % · Noble x 23–48 % · y 19–46 % · Orion x 30–45 % · y 15–49 %. Phone crops must keep face + bottle (Throne: bottle right, face left; Regal: bottle left, face right). Alt text: "Bhuvan Bam holding Throne" etc. |
| The pieces on the board (hero, cards, builder) | `{throne,regal,noble,orion}-1.webp` (white seamless) → alpha cut-outs (§4 new media) | Cut-outs on the board; `mix-blend-mode: multiply` over ivory as the fallback |
| Chapter scenes | Throne `brand/home-image-3.webp` (desktop) / `home-image-4.webp` (phone); Orion `home-image-5` / `home-image-7`; Regal `products/regal-7.webp`; Noble `products/noble-9.webp` | Full-bleed in the piece's own chapter only; **no persona photos below the hero** (product-first). Never `home-image-1/2` (ताश campaign) or `home-image-6` (baked-in text) |
| Notes stills | `throne-4`, `regal-4`, `noble-4`, `orion-5` | PDP and chapters; their in-image claims are not repeated as live text (§6) |
| PDP gallery | `orion-1…9.webp` as live (includes `orion-3`, him with Orion) | Unchanged order; the persona appears there only because the live gallery has it |
| Army / duo / set shots | `throne-8.webp`, duo `*-1.webp`, `the-legacy-set-4-20ml-1/2.webp` | Duo and set cards |


## 3. Motion principles

> Completed by `revamp-motion-director`, 2026-10-26 (draft). The bar is the KK eclipse: a real scroll-driven transformation on the home hero, not a fade. Stack: Vite + vanilla JS + GSAP (ScrollTrigger + Flip ship in `gsap`) + CSS. No new dependencies.

| Principle | Rule |
|---|---|
| Tone | Deliberate, like a move on a board. The board **tilts and folds** on `--ease-inout` (GSAP `power3.inOut`); pieces **land** on `--ease-out` (GSAP `expo.out`). Entrances 560–1000 ms. Nothing bounces, nothing overshoots, no elastic or back eases |
| One hero moment per page | Home: **The One & Only** (scroll-scrubbed; replaces "Set the Board", see §4.1). Collection: **Make a Move** (tap). Product: **Rank by Rank** (scroll-scrubbed). Everything else is a quiet reveal (`initReveals`, `wordRise`, `crossfade`) |
| End state first | Every hero ships as its **final static HTML** (home: H1 + The Four with prices and ATC, prerendered into `index.html`). Motion only *rewinds* that DOM to a start state and plays it forward. No black voids (audit H-3), no CLS (H-2) |
| Arm before paint | A 0.4 KB inline `<head>` script adds `html.board-armed` (start-state CSS) **only** when motion is allowed and the page loads at the top. Without it, the visitor gets the end state. JS failing to start within 3.5 s disarms (see §4.1 failure) |
| Low-power gate | `prefers-reduced-motion`, `Save-Data`, or `navigator.deviceMemory ≤ 2` → end state only, no sticky travel, no scrub. A URL hash (deep link) also skips the arming |
| Phones first (390 px) | No pinned horizontal travel below 768 px; snap rails instead. Vertical sticky travel ≤ 160svh (exception, owner decision 2: the home hero, 260svh travel with a skip link and a tap-to-jump row; 180svh short mode as fallback, §4.1). Only `transform`, `opacity`, `clip-path` animate, plus one variable-font word at a time |
| Sticky, not pin | Heroes use a CSS `position: sticky` stage inside a tall wrapper, scrubbed by ScrollTrigger (no `pin: true` spacer insertion). The wrapper height is in the CSS from first paint, so arming never shifts layout. `svh` units, so the iOS URL bar never jolts the stage |
| Scrub feel | `scrub: 0.6` desktop (with Lenis), `scrub: 0.35` phones (native scroll). No snap (as built, owner-approved 2026-10-27) |
| Accent follows the piece | The active piece sets `data-piece` on `<html>`; `--metal` (header dot, focus ring, buttons) transitions in `--t-fast`. This is the colour thread across every page |
| Page changes | Cross-document View Transitions: root crossfade 200 ms; the clicked bottle carries into the PDP in 360 ms (§4.6). Off under reduced motion |
| Never | WebGL/3D, canvas, frame sequences or video in the preview. Phase-2 upsell only (see end of §4) |

### Timing tokens (map to §2)
| Token | Value | GSAP equivalent | Used for |
|---|---|---|---|
| `--t-fast` | 220 ms | `duration: .22` | Piece lift on tap, accent colour, arrow retract |
| `--t-base` | 560 ms | `.56` | Arrow draw, result card, sticky bar |
| `--t-slow` | 1000 ms | `1` | Word rises, chapter reveals |
| `--ease-out` | `cubic-bezier(.16,1,.3,1)` | `expo.out` | Pieces landing, text rising |
| `--ease-inout` | `cubic-bezier(.65,0,.35,1)` | `power3.inOut` | Board tilt and fold, band scan |

## 4. Signature moments

### At a glance
| # | Page · section | Moment | Technique | Added cost (phone) | Reduced-motion end state |
|---|---|---|---|---|---|
| 1 | Home · `hero-one-and-only` | **The One & Only** ★ hero | Sticky stage + existing `scrub()`: per seat light → `clip-path` square opening → triplet (scrubbed `wordRise` pattern, one variable-font word) → clip onto the bottle box → 120 ms photo-to-cut-out hand-off → `Flip` to the square; "The One & Only." lands; v1 `Flip` fold into The Four. 260svh phone travel, skip link + tap-to-jump row | ≈ 5.5 KB JS + 0.5 KB inline · portraits ≈ 189 KB measured (≤ 70 KB each) + cut-outs ≤ 100 KB · 0 video | H1 + static four-persona squares + "The One & Only. - BHUVAN BAM" + The Four (live price + struck was-price, ATC) |
| 2 | Home · `piece-chapter` ×4 | **Four Pieces** | `initReveals` clip reveal + `wordRise` triplets + ScrollTrigger `onToggle` sets `data-piece` | ~1.5 KB · scenes lazy ≤ 70 KB each | Chapters static, triplets set, accent per chapter by CSS |
| 3 | Collection · `make-a-move` (teaser on home) | **Make a Move** ★ hero | Tap state machine + SVG arrow (`pathLength=1`, CSS `stroke-dashoffset`) + `crossfade` result card | ~3 KB · 0 new media (reuses cut-outs) | Arrow shown drawn, card swaps instantly |
| 4 | Home · `piece-finder` | **Which piece are you?** | `crossfade` (existing) | ~1 KB | Result swaps instantly |
| 5 | Product · `rank-by-rank` | **Rank by Rank** ★ hero | GSAP `scrub()` on a sticky piece; light band masked to the bottle by its own alpha cut-out | ~2 KB · 1 cut-out ≤ 30 KB (lazy) | All three ranks lit, no band, sentence shown |
| 6 | Sitewide · card → PDP | **The Piece Travels** | Cross-document View Transitions + `NEW HELPER carryOnNavigate` | ~0.6 KB JS + CSS · 0 media | Plain navigation |
| 7 | Home · `identity` | **The Identity** | `wordRise` (existing) | ~0.3 KB | Text static |
| 8 | Product · `sticky-move-bar` | **Sticky move bar** | IntersectionObserver + CSS transform (Underneat `pdp-bagbar`) | ~0.5 KB | Bar appears without slide |

Supporting quiet motion (no moment status): board-header hairlines draw once (CSS + `initReveals`, ≤ 800 ms); move-card arrows draw on enter (same CSS as §4.3, triggered by `initReveals`); review bars `meterFill`; filters `flipReflow`; header `hideOnScroll`; rails `mountRailArrows` on ≥ 768 px.

---

### 4.1 The One & Only (home hero) ★
> Re-specified by `revamp-motion-director`, 2026-10-26, after owner approval (decisions 1–4 at the top). Replaces v1 "Set the Board" (collapsed below; its structure rules carry over: end state first, sticky not pin, Flip fold, arm-before-paint, failure handling).

**What changed vs v1**
| v1 Set the Board | v2 The One & Only |
|---|---|
| Pieces rise out of the board on their own | **He sets each piece down.** Each square opens into his persona photo for that scent, then closes onto the bottle in his hand, and the cut-out king lands on the square |
| 0 portraits; founder band lower down with `orion-3` | **4 persona photos** in the hero (`{piece}-3.webp`, ≤ 70 KB each on phones); the lower band is words only (§4.7) |
| Ends on The Four with "one price" | Ends on "The One & Only." + "- BHUVAN BAM", then The Four with **live price + struck compare-at** + ATC |
| Phone travel ≤ 160svh | Phone travel **260svh** (owner decision 2: all four seats in full), with a visible "Skip to The Four ↓" and a tap-to-jump row of four squares. Short mode (180svh) is one attribute away |

**Where and what the visitor sees.** Home, section 3, first screen. The H1 "Power isn't inherited. It's built." sits over a 2 × 2 ebony/ivory board (mono labels a1 · b1 · a2 · b2); the Throne square glows. As the thumb moves, the Throne square **opens** into a frame showing Bhuvan Bam in black leather, holding Throne. "ABSOLUTE. DARK. UNRIVALLED." rises word by word under him, then "Late dinners · Long drives · All Nighters" in mono. The frame then **closes onto the bottle in his hand**, the photo becomes the cut-out bottle, and that king **drops onto its square**. The same happens for Regal, Noble and Orion. With four kings standing, "The One & Only." lands across the board, signed "- BHUVAN BAM", and the board **folds into The Four**: four tiles with live price, struck was-price and Add to Cart. One man, four personas, one hand, then the board is yours.

#### Structure (end state first)
- **Prerendered HTML is the finished state:** `section.hero-oo[data-length="full"] > a.oo-skip + .oo-track > .oo-stage(sticky, 100svh) > h1 + ul.oo-strip (4 persona squares, 240/480w, lazy) + p.oo-line ("The One & Only." + "- BHUVAN BAM") + ul.the-four > li.tile ×4 (img.piece cut-out, name, review line, price block, ATC)`. The animated parts are added by `mount()`: `.oo-board` (CSS checker + 4 empty `.oo-slot`s), `.oo-frame ×4` (persona `<img>` + `.oo-bbox` proxy + triplet + occasion line), `nav.oo-rail`.
- **One image per piece.** The cut-out `<img>` inside each tile is the king on the board: in the armed state it is transformed to its bottle box, then to its slot, and the fold plays it back to identity. No duplicates.
- **Bottle box proxy:** `.oo-bbox` is an empty box inside the frame's image box (which keeps the photo's own 4:5 aspect; the frame letterboxes it with `--piece-deep`), placed by `--bx --by --bw --bh` (% of the crop, from `persona-boxes.json`). Clip insets and the `Flip.fit` target are both read from it, so the hand-off seam lines up at any width.
- **Armed state** (`html.board-armed`, set by the inline head script): the strip is `display: none` (its lazy images are never fetched), `.oo-line` and the tiles' text are at `opacity: 0`, and the track is `360svh` (phone) / `360vh` (desktop) **in CSS from first paint** (no CLS). The H1 is never hidden.

#### Trigger and timing
`scrub(track, { start: 'top top', end: 'bottom bottom', scrub: isDesktop() ? .6 : .35, invalidateOnRefresh: true, snap: desktop only, onUpdate }, build)`: the existing KK eclipse helper with its defaults overridden. Progress `p` runs over the **travel** (track minus the 100svh stage).

| Viewport | Track | Travel | Per seat | Notes |
|---|---|---|---|---|
| Phone < 768 | 360svh | **260svh** | 47svh (~395 px at 844) | No snap, native scroll, `scrub .35` |
| Tablet 768–1023 | 380svh | 280svh | 50svh | Phone layout, bigger squares |
| Desktop ≥ 1024 | **360vh** (as built, owner-approved 2026-10-27; was 400vh) | 260vh | 47vh | Lenis (dynamic import), `scrub .6`, **no snap**; the 2 × 2 board sits beside the persona frame (Run C, C1) |
| Short mode (`data-length="short"`) | 280svh | 180svh | Throne 68svh, others 23svh | Fallback if the 390 px critique finds full mode slow |

**The step table** (absolute `p`; a seat is `.18` long; seat n starts at `s = .04 + .18 × (n − 1)`: Throne .04, Regal .22, Noble .40, Orion .58)

| # | Step | `p` range | What moves (values) | Technique | Ease |
|---|---|---|---|---|---|
| 0 | **Hold** | 0 → .04 | Nothing moves. Throne square spot at full, "Scroll to play" cue (mono 12 px), rail + skip link visible | Static prerendered HTML + CSS | — |
| 1 | **Light** | s → s + .018 | Square n spot (`::after` radial gradient in `--piece-lit`) `opacity` 0 → 1; previous square spot → .35. `html[data-piece]` = piece n | `scrub()` + `onUpdate` accent | `power2.out` |
| 2 | **Open** | s + .014 → s + .072 | Frame `clip-path: inset()` from square n's rect (measured) to `inset(0)` of the frame box; photo `opacity` 0 → 1 in the first third; photo `scale` 1.12 → 1 (never > 1.15) | Clip-path square opening on one element; insets are function-based values, re-read on refresh | `power3.inOut` (`--ease-inout`) |
| 3 | **Speak** | s + .054 → s + .112 | Triplet words, one at a time (each ~.018): `yPercent` 110 → 0, `opacity` 0 → 1, `fontWeight` 300 → 800 on the rising word only. Occasion line (mono) `opacity` 0 → 1 at s + .094 | `wordRise` triplet pattern (`splitWords` markup) rebuilt as scrubbed tweens; one variable-font word at a time | `expo.out` (`--ease-out`) |
| 4 | **Close** | s + .112 → s + .148 | Words `opacity` → 0, `yPercent` → −30 (first .012); clip contracts from `inset(0)` onto the bottle box: `inset(by% (100−bx−bw)% (100−by−bh)% bx%)` | Clip-path to bottle box | `power3.inOut` |
| 5 | **Hand-off** | s + .144 → s + .151 | Cut-out (already sitting on the bottle box, `opacity` 0) → 1; photo → 0. ≈ 2svh of scroll, ≈ 120 ms at a normal flick | Opacity crossfade, no motion | `none` |
| 6 | **Land** | s + .151 → s + .18 | Cut-out from bottle-box vars to slot n vars; contact shadow `scaleX` .4 → 1, `opacity` 0 → .6 in the last third; frame `visibility: hidden` at end | `Flip.fit(img, bbox, { getVars: true, scale: true })` and `Flip.fit(img, slot, …)` measured on mount + refresh | **in-out** (as built, owner-approved 2026-10-27: `expo.out` read as a snap; the move should feel like a deliberate chess placement) |
| 7 | **The One & Only** | .76 → .86 | Four kings hold. `.oo-line` words rise (`yPercent` 110 → 0, stagger .012), "ONLY." `fontWeight` 300 → 800 (.78–.84), "- BHUVAN BAM" `opacity` 0 → 1 (.82–.86). `data-piece` removed (house colour) | `wordRise` pattern, scrubbed | `expo.out` |
| 8 | **Fold** | .86 → 1 | Rail + cue fade (.86–.89). `.oo-line` plays its Flip vars back to its end-state slot above the tiles (.86–.94). Board checker `opacity` → 0 as each square's light/stone tile surface fades in (.86–.94; desktop: 4 columns, stagger .015). Cut-outs play slot vars → identity (.87–.96). Tile text rises `y` 16 → 0, `opacity` 0 → 1, stagger .03 (.92–1.0): name, review line, then **price + struck was-price, ATC last** | v1 Flip fold, reused | `power3.inOut` (fold), `expo.out` (text) |

Repeat steps 1–6 for Regal, Noble, Orion. Labels: `hold`, `throne`, `regal`, `noble`, `orion` (each at s + .09: frame fully open, words up), `one`, `end`.

**Accent switch.** `onUpdate` maps `p` to a piece (`< .22` Throne, `< .40` Regal, `< .58` Noble, `< .76` Orion, then none) and writes `html[data-piece]` **only when it changes** (no per-frame DOM writes). Everything using `--metal` (header dot, rail ring, focus ring, buttons) has `transition: color, background-color, outline-color var(--t-fast) linear`. Each frame and square carries its own `data-piece`, so the photo frames never wait on the global switch. Scrolling back reverses cleanly because the mapping is from progress, not from one-shot callbacks.

**No snap anywhere** (as built, owner-approved 2026-10-27). `labelsDirectional` + Lenis produced non-monotonic states and could pull the scroll back a seat or out of the end state; each seat is a scroll plateau instead. Desktop layout: persona frame on the left, a real 2 × 2 board on the right (not the earlier 1 × 4 strip).

#### Skip link and tap-to-jump row
| Control | Markup | Behaviour |
|---|---|---|
| **Skip to The Four ↓** | `<a class="oo-skip" href="#the-four">`, first focusable element in the hero, visible (mono 13 px, ≥ 44 px target) bottom-right of the stage | JS: `smoothScrollTo(trackEnd)` (instant when more than one seat away; `scrub .35` plays the rest in ~350 ms). No JS: a plain anchor to the end-state tiles |
| **Tap-to-jump row** | `nav.oo-rail[aria-label="The four pieces"]`: 4 buttons, 28 px squares on a 44 px hit area, `aria-label="Jump to Throne"`, `aria-current="step"` on the active one | Done seats are filled in `--piece`; the active one shows a `--metal` ring and an inner fill `scaleY` = seat progress. Tap → scroll to that seat's label (`smoothScrollTo`; instant if > 1 seat away) |
| Placement | A 64 px bar at the bottom of the stage, outside every frame box: rail left, skip right | Frames are clipped to the area above it, so his photo never covers either control. The bar fades at the fold |
| Keyboard | Tab order: skip → rail → tiles | If a tile control receives focus mid-travel, jump to `end` first (focus never lands on a hidden button) |

#### Phone behaviour (390 × 844)
- **Vertical sticky travel only**, 260svh; no horizontal movement anywhere. Header `hideOnScroll` gives the stage the full height.
- **H1 stays put** at the top (Unbounded `clamp(26px, 7.4vw, 34px)`, ≈ 13svh). Board 2 × 2, squares ≈ 40vw, centred in 22–80svh.
- **Frame box:** from 15svh to `100svh − 64px` (the bar). The 4:5 photo box fills its width (358 × 447 px) at the top; the `--piece-deep` letterbox under it (≈ 190 px) carries the triplet, so **words never sit on his face** and need no scrim. Triplet `clamp(30px, 9.5vw, 44px)` ("UNRIVALLED." at 37 px ≈ 305 px wide, fits); `--piece-lit` on `--piece-deep` ≥ 8:1.
- **End state fits one screen:** H1 + line (≈ 7svh) + 2 × 2 compact tiles (cut-out ≈ 110 px, name, review line, price block, ATC 44 px) in ≈ 70svh, so the stage unsticks on the finished shop. The triplet lives in the chapters (§4.2), not the phone tile.
- **Short mode** (`data-length="short"`, 180svh): Throne runs steps 1–6 in full; Regal, Noble and Orion open to half the frame, show only their first word, then close and land. Same rail and skip.
- Landscape phones (`max-height: 560px`) are never armed: end state.

#### Desktop
Split stage: H1 and frame in columns a–d (persona box ≈ 60vh tall, triplet beside it at `min(6vw, 96px)`), board as a 4 × 1 row on e–h with a–h / 1–8 edge labels. The clip opens from a right-hand square across to the left frame; the cut-out lands back across on its square. The fold turns the row into The Four as a 4 × 1 tile row across the full width.

#### Reduced motion, low power, no JS: static finished state
No `board-armed` class, so the track is auto height and nothing is sticky: **H1** → **four persona squares** (2 × 2 on phones, 4 × 1 desktop; `{piece}-3` crops at 240w/480w, ≤ 25 KB each, lazy; caption = piece name; alt "Bhuvan Bam holding Throne" etc.) → **"The One & Only." "- BHUVAN BAM"** → **The Four** (piece, name, review line, live price + struck compare-at, "Incl. of all taxes", ATC). The board survives as a flat CSS checker band behind the tiles. `data-piece` is not set (house colour).

#### Fallbacks
| Failure | What the visitor sees |
|---|---|
| No JS, inline script blocked | Never armed → static finished state |
| JS not live 3.5 s after `DOMContentLoaded` | Inline timer swaps `board-armed` → `board-fallback`. At the top (`scrollY < 40`): track collapses to auto (below the fold, no visible shift), static state shows. Already scrolling: track height stays, the stage shows the end state sticky (no jump) |
| `mount()` throws | Caught by `mountSection`; `catch` adds `board-fallback` |
| Persona not decoded when its seat opens | Frame opens on plain `--piece-deep` with the piece name in mono; the photo fades in when `img.decode()` resolves. **No blur placeholder on his face** |
| Bottle box missing or off | Close onto a default box (centre 30 % × 45 % of the photo box); the seam is a 120 ms crossfade, so it degrades gracefully |
| Cut-outs not delivered yet | v1 rule: light/stone checker only, `{piece}-1.webp` with `mix-blend-mode: multiply` |
| Fonts late | H1 paints in size-adjusted "Arial Black" (LCP never waits); `settle()` refreshes the measured insets and Flip vars after `document.fonts.ready` |
| Arm conditions | Armed only if motion allowed, no `Save-Data`, `deviceMemory > 2`, page loaded at the top, no URL hash, `min-height: 560px` |

#### Technique and why
Existing helpers only: `scrub()` (KK eclipse), `Flip` (bundled in `motion.js`), `splitWords` / the `wordRise` pattern, `smoothScrollTo`, `settle()`, `hideOnScroll`, `initLenis` (desktop). **No new helper:** the hero timeline is brand code (`sections/hero-one-and-only/section.js`). GSAP over CSS scroll-driven animations because the hand-off needs measured boxes (bottle box, slots, tiles) and must run in Firefox; over video or frame sequences because the live site's 600-PNG sequence is its 13–16 s LCP. Clip-path rather than a scale mask because a non-uniform scale would distort his face (guardrail: frame clip and scale only, never warp).

#### LCP strategy
1. **The H1 is the LCP element** and is plain text in the prerendered HTML, never hidden, faded or transformed before the first scroll.
2. Nothing larger paints in the first viewport: the board is CSS; the Throne portrait and the cut-outs sit at `opacity: 0` in the armed state, so they cannot be LCP candidates.
3. Preload order in `<head>`: Unbounded woff2 → Hanken 400 → Throne portrait (`<link rel="preload" as="image" imagesrcset>`, default priority, after the fonts).
4. Loading: the 4 cut-outs are on the first-load path (they are the end-state tiles). Regal portrait at `requestIdleCallback` after `load`; Noble when Throne's seat starts; Orion when Regal's starts; each `img.decode()`d before its open.

#### Cost
| Item | Phone | Desktop |
|---|---|---|
| Hero JS | ≈ 5.5 KB gz brand code (timeline ≈ 3, rail + skip ≈ 1, accent + arm ≈ .8, measure/refresh ≈ .7) + inline arm script 0.5 KB | same |
| Hero CSS | ≈ 4 KB gz | same |
| Persona photos | 780w 4:5, **≤ 70 KB each**. Measured test encode (WebP q62, 2026-10-26): Throne 32 · Regal 66 · Noble 39 · Orion 52 = **≈ 189 KB** (target ≤ 200, cap 280) | 1080w ≤ 120 KB each |
| Cut-outs | 4 × 480w ≤ 25 KB = **≤ 100 KB** | 4 × 720w ≤ 40 KB = ≤ 160 KB |
| Static strip (unarmed visitors only) | 4 × 240/480w ≤ 25 KB, lazy (measured 4–7 KB at 240w) | same |
| Board, frames, video | 0 KB (CSS), 0 video, 0 frames | same |
| LCP risk | **Low:** text LCP, no image competes in the first viewport | Low |
| Main thread | Scrub writes transforms, opacity, one `clip-path` and one word's weight; layout is read only on mount/refresh | same |

**Image prep (build step, crop only):** per-piece 4:5 crop offsets that keep face and bottle (Throne crop x 20–100 % because its bottle reaches the right edge; Regal x 0–80 %; Noble and Orion centred), bottle boxes re-expressed in crop % into `persona-boxes.json`. Never regrade, retouch, mirror, AI-alter or blur his face.

---

<details><summary>v1 "Set the Board" spec (replaced by §4.1 above; kept for its structure rules)</summary>

**Where:** home, section 3, first screen. The visitor sees the H1 "Power isn't inherited. It's built." over an ivory-and-ebony board with **Throne** already standing on it. As they scroll, the board tilts toward them into a low stage; **Regal, Noble and Orion rise out of their squares** one by one, each with its first triplet word swelling behind it in Unbounded ("ANCIENT." "SILENT." "INFINITE."); then the board **folds flat and its squares become The Four tiles**, which land with name, triplet, review line, price and Add to Cart. The thumb sets the board; the story ends as the shop.

**Structure (end state first)**
- HTML (prerendered): `section.hero-stb > .stb-track > .stb-stage(sticky) > h1 + .stb-board + ul.the-four > li.tile ×4 (img.piece, name, triplet, review, price, ATC)`.
- The piece `<img>` inside each tile **is** the piece on the board: one image per piece, no duplicates. In the armed state each image is transformed from its tile box to its board square (`Flip.fit(img, slot, { getVars: true })`, slots are empty positioned boxes in `.stb-board`), and the timeline plays those transforms back to identity. That is the fold.
- The board is one element: `repeating-conic-gradient(var(--ebony) 0 25%, var(--ivory) 0 50%) 0 0 / 25% 25%` (shown as 4 × 4 near the stage, edge labels a–h / 1–8 in mono) with `perspective: 900px` on the stage and `transform-origin: 50% 100%`. Desktop splits it into **8 rank strips** so the fold staggers rank by rank.
- Pieces sit in a 2D overlay **outside** the 3D plane (cheap compositing), each standing on a CSS radial-gradient contact shadow.

**Trigger and timing** (progress of `.stb-track`; `start: 'top top'`, `end: 'bottom bottom'`)
| Track height | Phone 390: **260svh** (100 stage + **160 travel**) · Tablet: 300svh · Desktop: **320vh** (100 + 220) |
|---|---|

| Beat | Progress | What moves | Values | Ease |
|---|---|---|---|---|
| 0 · Hold | 0 → .05 | Nothing. "Scroll to set the board" cue (mono, 12 px) + visible "Skip to The Four ↓" link | — | — |
| a · Tilt | .05 → .30 | Board `rotateX` 8° → 58°, `y` 0 → 18svh, `scale` 1.15 → 1. H1 `y` 0 → −4svh, `scale` 1 → .9 (phone only). Throne `scale` .72 → 1 | transform only | `power3.inOut` |
| b · Rise | .30 → .72 | Regal (.30–.42), Noble (.42–.54), Orion (.54–.66): `clip-path: inset(100% 0 0 0)` → `inset(0)` + `yPercent` 40 → 0, so each rises out of its square's edge. Behind it its word: `opacity` 0 → 1, `scale` .92 → 1, `"wght"` 300 → 800; the previous word dims to .12. `html[data-piece]` switches to the rising piece (accent dot) | transform, clip-path, opacity, 1 font axis | `expo.out` (pieces), `power2.out` (word) |
| c · Fold | .72 → 1 | Words fade (.72–.80). Board `rotateX` 58° → 0° and its checker fades into the tiles' light/stone squares (.72–.86; desktop: 8 strips, .015 stagger). Pieces play their `Flip.fit` transforms back to identity (.74–.92). Tile text rises (`y` 16 → 0, `opacity`, stagger .03, .86–1.0), **price + ATC last** | transform, opacity | `power3.inOut` (fold), `expo.out` (text) |

- Desktop only: `snap: { snapTo: 'labelsDirectional', duration: { min: .3, max: .8 }, delay: .15, ease: 'power1.inOut' }` to the labels `tilt`, `rise`, `fold`, `end`. Phones: no snap.
- "Skip to The Four" uses `smoothScrollTo(trackEnd)`. If any tile control receives keyboard focus mid-travel, jump to the end (focus never lands on a hidden button).

**Technique and why:** brand section using existing `scrub(trigger, vars, build)` (KK eclipse helper) + `Flip.fit` (already bundled by `motion.js`) + `settle()` to re-measure after fonts. GSAP over CSS scroll-driven animations because the fold needs measured tile positions (Flip) and Firefox support; over video/frames because the audit's 600-PNG sequence is the 13–16 s LCP and black void. Lenis on desktop only (`initLenis`). The per-word weight swell is the KK `breatheType` idea, inlined into this timeline (one word animates at a time).

**Phone behaviour (390 × 844):** vertical sticky travel only, 160svh. Board fills the lower 55 % of the stage, 4 × 4 squares; pieces 72–96 px wide in two depths. One word at a time, centred behind the rising piece, `clamp(36px, 11vw, 48px)` (Unbounded is wide: "INFINITE." fits 390 at this size). End state: **2 × 2 tiles** (light/stone checker) with price + ATC in thumb reach after ~1.6 screens (live: 84–94 % down the page). Tablet/desktop: 4 × 1 row on the board, words at `min(9vw, 140px)` beside each piece.

**Reduced-motion / low-power end state:** no `board-armed` class, so the track is 100 % height: H1, eyebrow and The Four tiles (piece, name, triplet, review line, price, ATC), static. The board survives as a flat checker band behind the tiles (CSS only).

**Failure fallback**
| Failure | What the visitor sees |
|---|---|
| No JS / inline script blocked | Never armed → end state |
| JS not live 3.5 s after `DOMContentLoaded` (slow 4G, error in `mount`) | Inline timer swaps `board-armed` → `board-fallback`. At the top of the page (`scrollY < 40`): the track collapses to 100 % (below the fold, no visible shift) and tiles show. Already scrolling: the track height stays, the stage shows the end state sticky (no jump) |
| `mount()` throws | Caught by `mountSection`; the section's `catch` adds `board-fallback` |
| Cut-outs not delivered yet | Board squares become ivory/stone (light/light checker), pieces use `{piece}-1.webp` with `mix-blend-mode: multiply` (multiply on an ebony square would black out the bottle, so dark squares appear only under cut-outs) |
| Lazy fonts late | H1 paints in `"Arial Black"` fallback (LCP is never blocked); `settle()` refreshes triggers after `document.fonts.ready` |

**Cost**
| Item | Budget |
|---|---|
| JS | Brand section ≈ 4 KB gz on top of the shared GSAP + ScrollTrigger + Flip (55.3 KB gz measured, `library/references/motion-dev/README.md`). Inline arm script 0.4 KB |
| Media | 4 alpha cut-outs (NEW MEDIA, below): 480w ≤ 25 KB each → **≤ 100 KB phone**, 720w ≤ 40 KB → ≤ 160 KB desktop. The source `-1.webp` files are only 9–11 KB at 1000 px, so the multiply fallback is ≤ 25 KB total. Throne `fetchpriority="high"`; Regal/Noble/Orion `decoding="async"`, decoded before beat b via `img.decode()` |
| Board | 0 KB (CSS) |
| Video / frames | **0** (replaces 600 × PNG = 622 requests, and the 25 MB video) |
| LCP risk | Low: LCP = H1 text in prerendered HTML, never hidden or faded (only transformed after first paint). Throne image is the runner-up candidate, ≤ 25 KB, preloaded |
| Main thread | The scrub writes transforms only; the one font-axis tween repaints a single word. No layout reads during scroll (Flip measures once on mount and on `refresh`) |

</details>

---

### 4.2 Four Pieces (home chapters)
**Where:** home, section 5: four chapters (Throne, Regal, Noble, Orion), each on its own `--piece-deep` square with its scene, triplet, occasion line, notes, wear time, price and ATC.
**Trigger and timing:** on enter (`top 80%`): scene `clip-path: inset(14% 0 0 0)` → `inset(0)`, 1000 ms `--ease-out`; triplet `wordRise` (stagger .08 s, 1000 ms), and each word's `"wght"` steps 300 → 700 by a one-shot CSS transition (not scrubbed); price row + ATC fade-up 560 ms after the triplet. ScrollTrigger `onToggle` (`top 55%`/`bottom 45%`) sets `html[data-piece]`, so the header dot and buttons take the chapter colour.
**Technique:** existing `initReveals` (`[data-reveal="clip"]` variant in CSS), `wordRise`, ScrollTrigger toggle (Underneat `lib/scheme.js` pattern). Desktop: KK `sky-chapter` sticky split (scene sticky left, text scrolls right). Optional 0 KB parallax on the scene via CSS `animation-timeline: view()` inside `@supports`.
**Phone:** stacked, no sticky: scene (4:5, `home-image-4` / `home-image-7` / `regal-7` / `noble-9`), then text + ATC.
**Reduced motion:** all visible, triplets in final weight, accent per chapter set by CSS `[data-piece]` on the section.
**Failure:** no JS → content is plain HTML; reveals never hide anything without `html.motion-ok`.
**Cost:** ~1.5 KB JS; scenes lazy (`preloadNear`), phone 780w re-encodes ≤ 70 KB each (sources 29–109 KB). No LCP risk (below the fold).

### 4.3 Make a Move (collection hero; teaser on home) ★
**Where:** collection, section 5 (and the "Make a Move" jump chip in the board header). A 2 × 2 mini-board holds the four pieces. Tap one, then another: a chess-analysis **arrow draws from the first piece to the second**, and the named duo appears with its pair, its live price (compare-at struck) and Add to Cart. Example: Throne → Regal = **The King's Move**, ₹2,999 ~~₹3,998~~.
**Trigger and timing**
| Step | Visual | Timing |
|---|---|---|
| Idle | Prompt "Pick your first piece" (mono). Pieces stand on ivory/stone squares | — |
| Tap A | Piece lifts `yPercent −8`, contact shadow widens, square ring in its `--piece`; prompt "Now its partner"; the 5 duo images start prefetching | 220 ms `--ease-out` |
| Tap B | SVG arrow (straight, 10 px stroke on phones, A's `--piece` at 85 %, butt cap + arrowhead) from A's centre to B's: `stroke-dashoffset` 1 → 0 with `pathLength="1"`; arrowhead fades in for the last 120 ms | 560 ms `--ease-out` |
| Result | At +400 ms, `crossfade(card, swap)`: duo name (Unbounded), "Throne & Regal", ₹2,999 ~~₹3,998~~, ATC, duo shot `*-1.webp`; `aria-live="polite"` announces it | 600 ms (existing default) |
| Re-pick | Tapping a third piece replaces B: arrow retracts (220 ms), redraws | 220 + 560 ms |
| No named move (Orion + Regal, same piece twice) | Card: "No named move yet. Build your own bundle →" `/pages/pack-of-2` | same crossfade |

URL state `?move=throne-regal` so a move can be shared or deep-linked (it renders straight to the result, no animation).
**Technique:** brand state machine (buttons with `aria-pressed`), arrow path computed once per tap from `getBoundingClientRect` of the two squares (no layout reads during animation); the draw is a CSS transition on `stroke-dashoffset` (0 KB, off the GSAP ticker); result swap uses existing `crossfade`. View Transitions were considered for the card swap; `crossfade` already exists and also works in Firefox.
**Phone:** mini-board squares ~160 px (targets ≫ 44 px), placed in the lower thumb zone; the result card sits **above** the board so the thumb stays on the pieces; `scrollIntoView({ block: 'nearest' })` only if the card is off-screen.
**Reduced motion:** no lift (a 2 px ring instead), arrow shown fully drawn, card swaps instantly.
**Failure:** no JS → each square is a link to its anchor in `the-moves-grid` (the five named moves, static, with prices and ATC). In the Shopify port, Liquid renders that list; JS enhances it into the board.
**Cost:** ~3 KB JS; reuses the 4 cut-outs (cached from home) or the multiply fallback; duo images 5 × ≤ 20 KB, fetched on first tap only. No LCP risk.

### 4.4 Which piece are you? (home)
**Where:** home, section 7, ebony square. Four tap targets are the brand's own occasion lines; the answer shows the piece, price, ATC and its moves.
**Trigger and timing:** tap → `crossfade` 600 ms; the answered piece sets `html[data-piece]`.
**Technique:** existing `crossfade` (Underneat `hour-picks`).
**Phone:** 4 stacked targets ≥ 56 px; result card replaces the question in place (no scroll jump; height reserved with `min-height`).
**Reduced motion:** instant swap. **Failure:** no JS → the four answers are links to the four PDP/chapter anchors.
**Cost:** ~1 KB JS, 0 media (reuses piece images).

### 4.5 Rank by Rank (product hero) ★
**Where:** product (Orion), section 3, on an `--orion-deep` square. The Orion piece stands still while **a band of light scans down the bottle: crown → collar and body → base**. As it passes each part, the matching rank lights up beside it: TOP "Lavender, Lemon" at the crown, HEART "Geranium, Rose, Cherry" at the body, BASE "Patchouli, Sandalwood, Musk" at the foot, each joined to its part of the bottle by a hairline. It ends on the verbatim sentence "Orion is a parfum at 25% oil concentration … up to 8 hours …". The bottle itself becomes the notes chart.
**Trigger and timing:** scrubbed over the section (`start: 'top 70%'`, `end: 'bottom 60%'`, `scrub: .35` phone / `.6` desktop).
| Progress | Band position (of bottle height) | Rank lit | Ease |
|---|---|---|---|
| 0 → .33 | 12 % → 38 % (cross + crown) | TOP: `opacity` .38 → 1, label to `--orion-lit`, hairline `scaleX` 0 → 1 | `power3.inOut` |
| .33 → .66 | 38 % → 72 % (collar + body) | HEART lit, TOP settles to .7 | `power3.inOut` |
| .66 → .90 | 72 % → 88 % (base) | BASE lit | `power3.inOut` |
| .90 → 1 | Band fades out | All ranks at 1; the wear-time sentence `wordRise` once (`top 80%`) | `expo.out` |

**Technique:** existing `scrub()`; the band is a soft white linear-gradient strip (`mix-blend-mode: screen`) inside a container masked by the **Orion alpha cut-out itself** (`mask-image: url(orion-cut.webp)`, same file as the visible piece: 1 request), so light only touches the glass. Zone boundaries are CSS custom properties per piece (`--crown`, `--body`, `--base`), so the same section works for all four PDPs. GSAP rather than CSS `animation-timeline` for one code path that also runs in Firefox; GSAP is already on the page. Rank titles read TOP / HEART / BASE unless the client approves "The Entry / The Core / The Foundation" (client question 9).
**Phone (390):** piece column 40 % wide, `position: sticky; top: 12svh`, height 76svh; ranks column 60 %, three blocks of ~45svh each: total travel ≈ **150svh** (vertical only). Desktop: piece in 5 board columns, ranks in 3.
**Reduced motion:** all three ranks lit, hairlines drawn, band hidden, sentence visible. **Failure:** CSS default is "all lit"; JS adds `.rank-armed` to dim them, so no JS = readable. No `mask-image` support → band clipped to the image box at 35 % opacity.
**Cost:** ~2 KB JS; orion cut-out 480w ≤ 25 KB / 720w ≤ 40 KB, lazy via `preloadNear`. No LCP risk (below `pdp-main`).
**Image note (flag):** in `source/assets/web/products/`, **`orion-5.webp` is the notes still** (THE ENTRY / THE CORE / THE FOUNDATION), **`orion-3.webp` is Bhuvan Bam** holding Orion, and `orion-7.webp` is the car-window scene. §2 (notes still `orion-7`, founder `orion-5`) and §5 home #8 (`orion-5.webp` portrait) were corrected on 2026-10-26 after checking every image: Orion 1 studio, 2 ice box, 3 Bhuvan Bam, 4 claims card, 5 notes, 6 water, 7 car, 8 group of four, 9 basket. Throne, Regal and Noble: 3 = Bhuvan Bam, 4 = notes (verified). Note: `regal-4` lists "Oud, Labdanum, Bergamot" as THE ENTRY, but the Regal page gives top notes "Oud, Labdanum". Use the page text and flag the conflict.

### 4.6 The Piece Travels (card → PDP, sitewide)
**Where:** any product card (home tiles, collection grid, finder result) → the PDP. The tapped bottle grows from its card into the PDP's first gallery image while the rest of the page crossfades.
**Trigger and timing:** link click → cross-document View Transition. `::view-transition-group(carry)` 360 ms `--ease-out`; root crossfade 200 ms. Total ≤ 400 ms.
**Technique:** CSS `@view-transition { navigation: auto; }` on both pages + **`NEW HELPER carryOnNavigate`** (generic, belongs in `motion.js`):
```js
/** Shared-element page transition: on click, name only the clicked card's image, so the PDP's [data-carry-target] morphs from it. */
export function carryOnNavigate(root = document, { link = 'a[data-carry]', img = '[data-carry-img]', name = 'carry' } = {}) // returns cleanup()
```
It sets `view-transition-name` only on the clicked image (home has Orion in several places; duplicate names would cancel the transition) and clears it on `pageshow` (bfcache). The PDP's first image carries `view-transition-name: carry` in CSS. Both images are the same square `{piece}-1.webp`, so the morph is clean.
**Requirement:** the PDP's first image must be in the prerendered HTML of `products/orion/index.html` (same rule as the home hero); a client-rendered target means the browser finds no partner and falls back to the root crossfade.
**Phone:** the same (Chrome Android, iOS Safari 18.2+). Firefox: normal navigation.
**Reduced motion:** `@media (prefers-reduced-motion: reduce) { @view-transition { navigation: none; } }`. **Failure:** unsupported browser or missing target = plain navigation or crossfade; never a broken state.
**Cost:** ~0.6 KB JS + ~0.4 KB CSS, 0 media, no LCP risk (the PDP image is already its LCP and is cached from the card).

### 4.7 The Identity (home, words-only band)
**Where:** home, section 8, ebony square. **No photo** (revision 2: the photos now live in the hero). The verbatim THE IDENTITY text rises line by line, then the mono signature "- BHUVAN BAM" fades in.
**Trigger and timing:** `wordRise(el, { stagger: .035, start: 'top 82%' })`, 1100 ms `expo.out`; signature +300 ms, 560 ms fade.
**Technique:** existing `wordRise` (KK `founder-note`). **Phone:** same, quote at Unbounded 300, ≤ 2 sizes per viewport. **Reduced motion:** static text. **Failure:** text is plain HTML. **Cost:** ~0.3 KB, 0 media.

### 4.8 Sticky move bar (product, phones)
**Where:** product, phones < 768 px. "Orion · ₹1,499 · Add to Cart" slides up from the bottom once the main ATC scrolls out of view; it never covers the piece switch.
**Trigger and timing:** IntersectionObserver on the main buy block; `transform: translateY(100%)` → 0 in 260 ms `--ease-out`; hides when the buy block or the footer returns.
**Technique:** Underneat `pdp-bagbar` pattern, CSS transition. **Reduced motion:** appears and hides without a slide. **Failure:** no JS → no bar (the main ATC is still there). **Cost:** ~0.5 KB, height reserved with `padding-bottom` on `<body>` only while shown (no CLS: fixed element).

---

### Performance budget (phones first, mid-tier Android on 4G)

| Budget | Home | Collection | Product | How / note |
|---|---|---|---|---|
| **JS, gzipped** | **≤ 80 KB** (est. ≈ 75: GSAP stack 55.3 + starter core ≈ 4 + hero ≈ 5.5 + other home sections ≈ 4 + data ≤ 6) | ≤ 72 KB | ≤ 72 KB | Shared: GSAP + ScrollTrigger + Flip **55.3 KB** (measured). Today's empty scaffold `main` chunk is already **60.2 KB gz** (adds Lenis 5.5 KB). Data JSON adds **~18 KB gz** once sections import `data.js` (`products.json` 10.4 + `manifest.json` 7.7). To land the budget: **(1)** `initLenis` loads Lenis by dynamic `import()` on desktop only (−5.5 KB on phones); **(2)** a build step slices `products.json` to the fields the pages use (target data ≤ 6 KB gz); **(3)** sections below the fold mount in `requestIdleCallback` |
| Hero media | Phone: 4 persona portraits 780w **≤ 70 KB each, ≈ 189 KB measured** (cap 280) + 4 cut-outs **≤ 100 KB**. First-load path: Throne portrait (32 KB) + 4 cut-outs; Regal at idle after `load`; Noble and Orion one seat ahead on scroll. Unarmed visitors: 4 strip squares ≤ 25 KB each, lazy. Desktop: portraits 1080w ≤ 120 KB, cut-outs 720w ≤ 160 KB total | 4 card images ≤ 60 KB above the fold | `orion-1` 480w ≤ 15 KB (LCP image) | **0 video, 0 frames** on every page. The art director's ≤ 140 KB is met with room to spare |
| Fonts | **2 families preloaded:** Unbounded variable 300–800 (Latin subset, ≤ 45 KB woff2) + Hanken Grotesk 400 (≤ 20 KB); the Throne portrait preload comes after them | same | Unbounded only (as built, owner-approved 2026-10-27: no Hanken text in the first product screen) | Self-host, `font-display: swap`, `size-adjust` on the `"Arial Black"` fallback to keep the H1 swap shift-free. **Martian Mono is a 3rd family** (see risks) |
| LCP element in server HTML | **Yes:** H1 text (prerendered end state; portraits and cut-outs start at `opacity: 0`, so no image competes) | Must be: H1 + count (prerender `board-header`) | Must be: title + `orion-1` image (prerender `pdp-main` top) | Engine `LEARNINGS.md` open work #1; also needed for §4.6 |
| LCP target | ≤ 2.0 s | ≤ 2.5 s | ≤ 2.5 s | Live: 13.1 s / 5.8 s / 16.1 s |
| TBT (Lighthouse mobile) | ≤ 100 ms | ≤ 100 ms | ≤ 100 ms | Live 30–90 ms; no long task > 50 ms during scroll (scrubs write transforms only) |
| CLS | < 0.05 | < 0.05 | < 0.05 | Track heights and tile heights in CSS from first paint; images with `width`/`height` |
| First-load transfer (phone) | ≤ 450 KB (est. ≈ 315 armed: HTML 20 + CSS 18 + JS 75 + fonts 65 + Throne 32 + cut-outs ≤ 100; ≈ 380 once Regal loads at idle) | ≤ 400 KB | ≤ 400 KB | Live home: 622 image requests + 25 MB video |

### New media
| Asset | Source | Spec | Why |
|---|---|---|---|
| 4 alpha cut-outs: `throne-cut`, `regal-cut`, `noble-cut`, `orion-cut` | The brand's own `{piece}-1.webp` (white seamless, 1000 px), **background removal only** (no generation, no restyling) | WebP with alpha, 480w + 720w, tight crop to the bottle, floor shadow removed (CSS draws it) | Multiply blending blacks out a dark bottle on ebony squares; cut-outs are required for the full ivory/ebony board (§4.1) and are the light mask in §4.5. If any enhancement is ever needed, use **Nano Banana Pro** ("upscale and enhance this image to 4K quality"); never ByteDance Seedream/SeedEdit |
| Video loop | **None** | — | No brand footage fits a looping hero, and the concept is built from CSS + stills. The board is the motion |

### Phase-2 upsells (not in the preview)
| Upsell | Why it would be strong | Guard |
|---|---|---|
| Real-time 3D king (GLB) that turns on scroll through the triplet type, as in The Watch (SOTD 2026) | The pieces become objects you can turn | Commissioned model; desktop and tap-to-load on phones, poster first |
| 3D board for Make a Move with real piece models | A playable move | Same guard; the 2D builder stays the fallback |

### Motion risks
| Risk | Impact | Mitigation |
|---|---|---|
| **Three font families** (Unbounded, Hanken, Martian Mono) vs the 2-family budget; prices sit in the hero end state, so mono is above the fold | +1 font request on the LCP path | Recommended: prices and board labels in Hanken Grotesk with `font-variant-numeric: tabular-nums`, uppercase and tracking; or keep Martian Mono **not preloaded**, Latin-subset, ≤ 15 KB. Art director's call |
| JS over the art director's ~50 KB | The GSAP stack alone is 55.3 KB gz; the scaffold is 60.2 KB before sections | Budget set at ≤ 80 KB home with the three fixes in the table; still far below the live site's cost, TBT stays ≤ 100 ms |
| **Hero length on phones (260svh)** | Some visitors may find four full seats slow | Skip link + tap-to-jump row from the first frame; `data-length="short"` (180svh) is a one-attribute switch if the 390 px critique finds it slow (owner decision 2) |
| `clip-path` repaints on mid-tier Android | One clipped 780 px layer repaints per frame during open/close | Only one frame animates at a time; QA at 4× CPU throttle; if frames run > 16 ms, swap the open/close for opacity + frame scale on that device class |
| Hand-off seam (bottle box) | A mismeasured box makes the bottle jump at the photo-to-cut-out swap | Boxes measured per crop at build into `persona-boxes.json`; QA screenshots at each seat's `s + .148`; default-box fallback |
| Likeness not approved by the client | The hero loses its personas | Same timeline with `{piece}-1` pack shots on `--piece-deep` frames (`data-personas="off"`); the board, fold and prices are unchanged |
| Late JS on slow 4G leaves the armed start state | Visitor scrolls a board that doesn't move | 3.5 s disarm timer + `scrollY` check (§4.1 failure) |
| Cut-outs not ready by build | Ebony squares would black out the bottles | Light/stone checker + multiply fallback (§4.1) |
| Client-rendered PDP image | View Transition finds no partner | Prerender the PDP top (§4.6) |
| Image numbering in §2/§5 | Wrong file in the notes and founder slots | See the note in §4.5 |

## 5. Pages

Routes in `../client.json`: home `/`, collection `/collections/shop-all/`, product `/products/orion/`. Each section = `preview/src/sections/<name>/section.js` + `section.css` with a `Shopify port:` comment.

**Prices everywhere mirror the live site** (`products.json`, `content/collections__shop-all.md`), rendered with the §2 price block: sale price, then the compare-at struck through when it differs.
| Item | Price | Was (struck) |
|---|---|---|
| Throne 100ml | ₹2,399 | ₹2,599 |
| Regal 100ml · Noble 100ml | ₹1,399 | ₹1,499 |
| Orion 100ml | ₹1,499 | — (compare-at equals price) |
| The King's Move · The Absolute Shift | ₹2,999 | ₹3,998 |
| The Upper Hand | ₹2,999 | ₹3,889 (live value; flagged §6) |
| The Endgame · The Clean Slate | ₹2,199 | ₹2,998 |
| The Legacy Set (4 × 20ml) · Pataka Red · Golden Glow | ₹1,799 | ₹1,999 |

### Home
| # | Section (`Shopify port`) | Content (source) | Layout | Motion |
|---|---|---|---|---|
| 1 | `service-bar` (announcement-bar.liquid) | "Dispatched within 24–36 working hours · Delivered in 5–7 working days · Damaged or wrong item? Report within 48 hours" (`pages__shipping-policy.md`, `pages__refund-policy.md`; condensed wording, fact-check against source) | One mono line on ebony; ticker below 390 px | Static |
| 2 | `header` (header.liquid) | Logo `logo-1.webp`; menu from `navigation.json`: Shop All · Throne · Regal · Noble · Orion · Legacy Gift Set · Know Sarkar · Track Order; cart | Logo centre, drawer on phones; a piece-colour dot shows the active `--piece` | Hide on scroll down (`hideOnScroll`, Underneat `header` pattern) |
| 3 | `hero-one-and-only` (hero-one-and-only.liquid: 4 blocks, each = product + persona image + bottle-box settings; heading) | Eyebrow "SARKAR · Unisex parfum by Bhuvan Bam" ("Sarkar by Bhuvan Bam": `collections__shop-all.md`) + H1 "Power isn't inherited. It's built." (`home.md`; approved by the owner, decision 1; audit H-5; client to confirm). Four seats: persona photos `{throne,regal,noble,orion}-3.webp` (**client to confirm**), each with its triplet (`home.md`) and occasion line (`products__*.md`). Landing line "The One & Only." + "- BHUVAN BAM" (`pages__know-sarkar.md`). Ends as **The Four**: name, triplet (desktop tiles only; phones get it in the chapters), review line (§6 rule), live price + struck was-price (table above), Add to Cart | Stage: 2 × 2 board on phones, persona frame between the H1 and the 64 px skip/rail bar; desktop split (persona left, 4 × 1 board right). End state 2 × 2 tiles on phones, 4 × 1 on desktop. Pattern: KK `hero-eclipse` (sticky scrub) + v1 Flip fold | **The One & Only** (§4.1) |
| 4 | `full-board` (featured-product.liquid) | **The Legacy Set (4 × 20ml)** ₹1,799 ~~₹1,999~~ (`products.json`; box reads "REGAL · NOBLE · ORION · THRONE", `the-legacy-set-4-20ml-1.webp`), framed as the trial entry: "All four pieces, 20 ml each"; tester slot `[7 ml tester offer — needs client input]` | Stone surface; image + buy side by side, stacked on phones | Quiet reveal |
| 5 | `piece-chapter` ×4 (piece-chapter.liquid, `piece` select + product) | Per piece: triplet, family label, occasion line, "It smells like …" line, top/heart/base notes, wear time verbatim ("up to 10 hours" Throne/Regal, "up to 8 hours" Noble/Orion), live price + was-price, ATC (`products__*.md`); scene image per §2 (no persona photo: he has handed the board over) | Dark square in `--piece-deep`; phone: scene on top, text + ATC below; desktop sticky split. Pattern: KK `sky-chapter` | **Four Pieces** (§4.2) |
| 6 | `make-a-move-teaser` (duo-moves.liquid) | The five moves with pairs and live prices: The King's Move (Throne & Regal) ₹2,999 ~~₹3,998~~ · The Absolute Shift (Throne & Orion) ₹2,999 ~~₹3,998~~ · The Upper Hand (Throne & Noble) ₹2,999 ~~₹3,889~~ · The Endgame (Noble & Regal) ₹2,199 ~~₹2,998~~ · The Clean Slate (Orion & Noble) ₹2,199 ~~₹2,998~~ (`products.json`) | Ivory; snap rail of 5 move cards, each a mini-board with two pieces and an arrow; "Make your own move →" to the collection builder | Arrow draws on enter |
| 7 | `piece-finder` (piece-finder.liquid, blocks: answer → product) | "Which piece are you?" Four answers = the verbatim occasion lines (`products__*.md`) → result card: piece, live price, ATC + its moves | Ebony; 4 tap targets ≥ 56 px | Result card `crossfade` (Underneat `hour-picks` pattern) |
| 8 | `identity` (founder-note.liquid) | THE IDENTITY text verbatim, ending "Built for you. The One & Only. - BHUVAN BAM" (`pages__know-sarkar.md`), **words only**, "client to confirm" | Ebony; quote in Unbounded 300, signature in mono | **The Identity** (§4.7), `wordRise` |
| 9 | `review-board` (reviews-summary.liquid; Judge.me restyled) | Star distributions for all four, verbatim (`products__*.md`), e.g. Orion 535/176/89/52/115; "4.0 · 967 reviews" for Orion; 3 verbatim review texts including one critical | Ivory; four mini bar charts in board cells | Bars fill on enter (`meterFill`) |
| 10 | `gift-strip` (featured-collection.liquid) | Pataka Red Gift Set ₹1,799 ~~₹1,999~~ · Golden Glow Gift Set ₹1,799 ~~₹1,999~~ (`products.json`) | Slim strip with a `--gift-gold` edge; festive campaigns live here, not in the hero | Static |
| 11 | `promise-band` (promise-band.liquid) | Shipping lines + the refund policy stated plainly: "We do not offer refunds; however, if the issue is genuine, a gift code of the same value will be provided" (`pages__refund-policy.md`); support@sarkar.store. Pattern: KK `promise-band` | Board cells, 2 × 2 on phones | Static |
| 12 | `footer` (footer.liquid) | Fragrances, Company, Policy menus (`navigation.json`); support@sarkar.store; phone `[support number — needs client input]`; Instagram / YouTube / X / Facebook @houseofsarkar; © Brix Lifestyle Private Limited; "THE ONE & ONLY" | Ebony; edge-to-edge sign-off | — |

**Founder band decision: split.** The photos move into the hero; the IDENTITY text stays as its own band (#8), words only. Why: (1) the four persona photos *are* the "one man, every piece" story and only work in sequence, so they belong in the scrubbed hero; a fifth appearance of `orion-3` lower down would repeat him; (2) the full IDENTITY paragraph (~70 words) is too long for a scrubbed 390 px stage, so the hero takes only its last line, "The One & Only. - BHUVAN BAM"; (3) chapters, moves and reviews sit between his two appearances, so the page argues the product on its own, as he asks ("the perfume should still stand", S4).

### Collection (`shop-all`)
| # | Section (`Shopify port`) | Content (source) | Layout | Motion |
|---|---|---|---|---|
| 1 | `service-bar`, `header` | As home | | |
| 2 | `board-header` (main-collection-banner.liquid) | H1 `[Shop all SARKAR parfums — client wording]` (audit C-5); count **12** (4 parfums, 5 duos, the Legacy Set, 2 gift sets; `collections__shop-all.md`); jump chips: The Four · The Moves · The Full Board & Gifts | Ivory; board edge labels a–h | Hairline board draws in once (stroke-dashoffset, ≤ 800 ms) |
| 3 | `filter-bar` (facets.liquid) | Family: Leather (Throne) · Oud (Regal) · Citrus (Noble) · Fresh (Orion), as on the shop-all chips (`collections__shop-all.md`; Noble's conflict flagged in §6); price bands from live sale prices: ₹1,399–1,499 · ₹1,799 · ₹2,199–2,999 | Sticky chip rail; filters really filter, client-side | `flipReflow` (Underneat `collection-grid` pattern) |
| 4 | `the-four-grid` (main-collection-product-grid.liquid) | Four parfum cards: piece on an ivory square, name, family, triplet, wear time verbatim, review line, live price + was-price, ATC | Phone 2 cols, desktop 4 | **The Piece Travels** to the PDP |
| 5 | `make-a-move` (duo-builder.liquid; one product block per named pair) | Tap two of the four pieces → named duo + live price + was-price + ATC (the five pairs above). Orion + Regal, or the same piece twice → "No named move yet. Build your own bundle →" `/pages/pack-of-2` (`pages__pack-of-2.md`) `[bundle pricing — needs client input]` | 2 × 2 mini-board + result card, in thumb reach on phones | **Make a Move** (§4.3) |
| 6 | `the-moves-grid` | The five duo cards: pair, live price + was-price, `*-1.webp` shot | Snap rail on phones, 5-up on desktop | Quiet reveal |
| 7 | `full-board-grid` | The Legacy Set, Pataka Red, Golden Glow (₹1,799 ~~₹1,999~~ each) | 3 cards; Legacy Set first and larger | Quiet reveal |
| 8 | `returns-note` (collection-policy-note.liquid) | Refund + 48-hour claim window verbatim (`pages__refund-policy.md`). Pattern: Underneat `returns-note` | Ebony square | Static |
| 9 | `collection-copy` (collapsible) | `[Brand-voice SEO copy — needs client approval]`; the live block's "Eau de Parfum" and Noble "leather" are not reused (§6) | Collapsed `<details>` | — |
| 10 | `footer` | As home | | |

No persona photos on the collection: the board is the shopper's here.

### Product (`orion`)
| # | Section (`Shopify port`) | Content (`content/products__orion.md` unless noted) | Layout | Motion |
|---|---|---|---|---|
| 1 | `service-bar`, `header`, breadcrumb (Shop all › Orion) | | | |
| 2 | `pdp-main` (main-product.liquid; blocks: title, rating, price, piece switch, buy buttons, service line) | **Orion (100ml)** · "UNISEX FRESH PARFUM" · **"4.0 · 967 reviews"** beside the title, linking to the distribution (audit P-6; `audit/before/product-desktop.png`) · "Workdays · Morning runs · The everyday" · "It smells like citrus , lavender and early wins." (verbatim, spacing as source) · **₹1,499** "Incl. of all taxes" (no was-price: compare-at equals price) · "The other three" piece switch: Noble, Regal, Throne (audit P-5) · qty · Add to Cart · under the ATC: "Dispatched within 24–36 working hours · Delivered in 5–7 working days · Damaged or wrong item: report within 48 hours for a replacement or gift code" (policy pages) · `[Gift on the house: 7 ml on orders above ₹1,999 — needs client input]` | Phone: gallery (9 images `orion-1…9.webp` in live order, snap; `orion-3` is him with Orion) then panel; desktop: sticky buy box beside the gallery (audit P-7) | **The Piece Travels** in |
| 3 | `rank-by-rank` (product-notes.liquid; metafields top/heart/base) | TOP: Lavender, Lemon · HEART: Geranium, Rose, Cherry · BASE: Patchouli, Sandalwood, Musk; ends on "Orion is a parfum at 25% oil concentration so it stays close and lasts long up to 8 hours depending on your skin, the weather and how much you apply." Tier titles "The Entry / The Core / The Foundation" only if the client confirms (they appear in `orion-5.webp`) | Orion-deep square; phone: piece left 40 %, ranks right | **Rank by Rank** (§4.5) |
| 4 | `spec-squares` (product-specs.liquid) | Board cells: "25% oil concentration" · "up to 8 hours" · "100 ml" · "Made in India" · "Best before 3 years from the manufacturing date" (Legal Information). Not shown: cruelty-free, IFRA, "formulated in" (§6) | 2 × 3 cells on phones, 5-up desktop, mono | Static |
| 5 | `pdp-details` (collapsible tabs) | Product Description, How To Use, the 5 FAQs, Shipping, Refunds & claims, Legal Information: all verbatim | Accordions | Native `<details>` |
| 6 | `layer-with` (product-pairings.liquid) | "Layer Orion with": The Absolute Shift (Throne & Orion) ₹2,999 ~~₹3,998~~ · The Clean Slate (Orion & Noble) ₹2,199 ~~₹2,998~~ (audit P-12); then Noble, Regal, Throne | Move cards with arrows; snap rail on phones. Pattern: KK `wear-it-with` | Arrow draws on enter |
| 7 | `pdp-reviews` (product-reviews.liquid; Judge.me restyled) | "4.0 · 967 reviews"; 5★ 535 (55%) · 4★ 176 (18%) · 3★ 89 (9%) · 2★ 52 (5%) · 1★ 115 (12%); review texts verbatim, text-first sort, critical ones kept (e.g. "Smells good but doesn't last long") (audit P-14). Pattern: Underneat `pdp-reviews` | Ivory board cells | Bars fill on enter |
| 8 | `full-board` | "Not sure yet? Try all four": The Legacy Set (4 × 20ml) ₹1,799 ~~₹1,999~~ | Stone | Quiet |
| 9 | `sticky-move-bar` (part of main-product) | Orion · ₹1,499 · Add to Cart | Phones only, after the main ATC leaves view; never covers the piece switch. Pattern: Underneat `pdp-bagbar` | Slide up |
| 10 | `footer` | As home | | |

## 6. Facts and gaps

**Rules.** Facts only from `source/` (and, for the founder, verbatim quotes with an S# from `research/founder-bhuvan-bam.md`, used as evidence for the concept, **not as site copy** unless the client approves). Unknowns become visible tags styled with `--accent-line`, e.g. `[needs client input]`. Quote verbatim, including the brand's own typos, and flag them.

### Verified extras (outside the text crawl)
| Fact | How verified |
|---|---|
| Orion "4.0 · 967 reviews · Verified" | Live screenshot `audit/before/product-desktop.png` (auditor, 2026-10-26); 967 = 535+176+89+52+115 in `products__orion.md` |
| Bottle colour mapping: Throne black, Regal amber, Noble burgundy, Orion blue | `{piece}-1.webp` and `contact-sheet.jpg`, by eye and by PIL sampling |
| The King's Move handle is `the-king-gambit-throne-regal-2-100ml` | `products.json` |
| Bhuvan Bam appears holding each piece in a distinct persona: Throne black leather + green-tint lenses; Regal brown suede + amber lenses; Noble burgundy suit + rose lenses, leather chair; Orion pale-blue shirt + sweater + blue round lenses | Viewed `products/{throne,regal,noble,orion}-3.webp` on 2026-10-26; still **client to confirm** |
| Live prices and compare-at prices (table in §5) | `products.json` variants; `collections__shop-all.md` "Regular price / Sale price" text |
| The chess king comes from his "childhood love for chess"; he played "all the characters" | S4 (reported), S11 (verbatim) |

### Review-line rule (cards)
| Piece | Show | Source |
|---|---|---|
| Orion | "4.0 · 967 reviews" | verbatim, screenshot |
| Throne / Noble / Regal | Review count only, as the sum of the page's own distribution (622 / 595 / 466), **no average** until the Judge.me figure is supplied; the fact-checker re-adds the sums | `products__{throne,noble,regal}.md` |

### Claims the site must NOT make
| Banned | Why |
|---|---|
| **Any BB Ki Vines character name, catchphrase or likeness; any reference to Taaza Khabar, Dhindora, Rafta Rafta, Titu Talks** | Trademarked or third-party IP; profanity-pun names; owner guardrail (founder research §8) |
| Persona names other than the piece names (no "The Boss", "The Rebel" etc.) | Invented characters; the personas are the scents |
| Anything implying his role beyond the sources: "his formula", "blended by Bhuvan", "his favourite", a signature or endorsement he didn't give | Not in source; only "Sarkar by Bhuvan Bam", THE IDENTITY text and the S# quotes exist |
| Audience numbers (26.5M, 20.6M), awards, "first creator to…" | Not brand claims; some UNVERIFIED |
| Press quotes from S2/S4 as on-site copy | Pitch evidence only, until the client approves (owner decision 3) |
| Any average rating other than Orion's 4.0; rounding up; hiding 1-star shares (Regal 27 %) | Not stated / audit rule |
| "Cruelty free", "IFRA certified/compliant", "Formulated / made in France / Spain" as text | Image-only claims (P-8) that **conflict**: `regal-6.webp` says "FORMULATED IN SPAIN", `throne-5` / `noble-5` / `orion-6` say "IN FRANCE"; press (S1–S3) also says France/Spain and IFRA; the legal block says "Made in India". Unconfirmed |
| "Eau de Parfum" | Conflicts with "parfum at 25% oil concentration" (`products__*.md`, `pages__know-sarkar.md`) until the client picks one |
| Noble "leather" | Not in Noble's notes (`products__noble.md`); only in the shop-all SEO copy |
| Free shipping, COD, prepaid discounts | Not established ("more savings on prepaid orders" is vague; the cart shows "Shipping Free" only at ₹0) |
| Projection, sillage, ingredients beyond "Alcohol Denat., Fragrance", bottle material | Not in source (`missing.md`) |
| "% off", "Save ₹…", computed discounts; any was-price not on the live site; pack-of-N prices in the main UI | Prices mirror the live sale + compare-at only (owner decision 2); the live site shows no percentage |
| Chess claims beyond the bottle shape and the names (e.g. "Regal is the queen") | All four are king silhouettes; board labels a–h / 1–8 are decoration only |

### Flag, don't fix
- Noble heart note "Confiner" (text) vs "Conifer" (`noble-4.webp`): quote the text, flag to client.
- "citrus , lavender" spacing in Orion's line.
- Noble family label: "CITRUS" (`collections__shop-all.md`, product page) vs "FRESH · WOODY · AROMATIC" (`home.md`).
- The Upper Hand compare-at ₹3,889 vs ₹3,998 on the other Throne duos (shown as live).
- Orion's compare-at equals its price (₹1,499), so it shows no was-price while the other three do.

### Client questions (from `missing.md` hand notes, the audit and the founder research)
1. **Bhuvan Bam likeness:** approve the four persona photos (`{piece}-3.webp`) in the home hero, cropped and framed but never altered, and THE IDENTITY text with "- BHUVAN BAM" as a band.
2. Any persona or campaign footage from the "House of Sarkar" teaser (S5) that could replace the stills later?
3. Parfum wording: "parfum at 25% oil concentration" or "Eau de Parfum"? `[needs client input]`
4. 7 ml testers (₹0, compare-at ₹299 / ₹149): free sample, "Gift on the house" above ₹1,999, or loyalty perk? `[needs client input]`
5. Retire the 65 pack-of-N SKUs (unpublish, or noindex + 301) now that Make a Move covers the named pairs?
6. Bundle-builder pricing for pairs with no named duo (Orion + Regal, same-piece pairs).
7. Which support number is right: +91 92177 55755 (legal block), +91-92171 75575 (refund page), or `wa.me/9217175575`?
8. Formulated in France or Spain? Cruelty-free and IFRA certificates?
9. One family label per parfum (Noble: Citrus, or Fresh · Woody · Aromatic).
10. May "The Entry / The Core / The Foundation" be used as text?
11. Average ratings for Throne, Regal and Noble from Judge.me.
12. Approve the H1 wording.
13. Is The Man Company fragrance ambassadorship (2022, S14) over? (Never mentioned on site; check for conflicts.)

## 7. Tech

Vite with vanilla JS, scaffolded from `engine/starter/`. Sections live in `preview/src/sections/<name>/` as `section.js` (`render(data)` + optional `mount(el)`) + `section.css`, each with a `Shopify port:` comment naming its Liquid file. Data from `source/products.json` and `source/content/*.md` via `lib/data.js`; images from `source/assets/web/`.

| Concern | Rule |
|---|---|
| Hero in HTML | Prerender the hero's end state (H1 + "The One & Only." + The Four with prices) into `index.html` at build time; `mount()` only enhances (LEARNINGS open work #1) |
| Prices | Render `price` and `compare_at_price` from `products.json`; show the struck compare-at only when it is greater than the price |
| Persona images | Build step crops `{piece}-3.webp` to 4:5 (780w ≤ 70 KB, 1080w ≤ 120 KB) and 240w squares for the static strip; bottle boxes stored in a small JSON next to them. Crop only, no other processing |
| Fonts | Self-host Unbounded (one variable file) + Hanken 400 + Martian Mono 400; preload the two above-the-fold files; `font-display: swap` |
| Images | WebP at displayed width with `srcset` / `sizes`; explicit `width` / `height`; LQIP from `lib/lqip.json` |
| Motion | GSAP + ScrollTrigger + Flip only; no new dependencies; no video, canvas or WebGL |
| Duo builder | A data map of the 5 named pairs → product handles; anything else → `/pages/pack-of-2` |

**Targets:** mobile Lighthouse performance ≥ 85, accessibility ≥ 95; LCP ≤ 2.5 s (live: 13.1 s home, 16.1 s Orion); CLS < 0.1 (live 0.945); no horizontal overflow at 390 px or 1440 px (live PDP is 1,467 px wide); Safari, Chrome, Firefox.

## Owner decisions (resolved 2026-10-26, Sarthak)

| # | Decision | Chosen |
|---|---|---|
| 1 | **Hero H1** | Brand line "Power isn't inherited. It's built." (`home.md`) on the site; "One man. Every piece." is the pitch title only |
| 2 | **Hero length on phones** | All four seats in full (260svh travel) with skip link + tap-to-jump row; short mode (180svh) only if it feels slow at 390 px |
| 3 | **His press quotes on the site** | None; only THE IDENTITY text, words only (§4.7). S# quotes stay in the pitch deck |
| 4 | **Prices** | Mirror the live site, including struck compare-at prices (§2 price block, §5 table) |

## As-built changes approved by the owner (Sarthak, 2026-10-27)
These change the spec above. Where they conflict, this list wins.

| Run | Change | Where |
|---|---|---|
| C | Desktop hero track 360vh (was 400vh); no snap anywhere; desktop is a 2 × 2 board beside the persona frame | §4.1 |
| C | Bottle landing ease is in-out (a deliberate placement), not `expo.out` | §4.1 step 6 |
| C | Product page preloads Unbounded only (no Hanken text on its first screen) | §4 budget |
| D | Collection header: a dark band of the four kings that plays The King's Move on load; headline "Shop all" | §5 collection |
| D | Make a Move reveal: both bottles at scale + the move name; no clip opening and no word-rise, so the card is never blank | §4.3 |
| D | First king leans slightly away from the arrow (≤ 10 %) instead of toward its partner; arrows route around bottles | §4.3 |
| D | Orion buy panel: price + Add to Cart on the first phone screen; the form precedes "The other three" in DOM and on every width (tab order = visual order) | §5 product |
