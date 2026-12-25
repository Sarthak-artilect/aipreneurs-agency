# The AiPreneurs — Home hero as built ("Three Steps")

A complete description of the current hero section of theaipreneurs.com's redesign preview, written so that someone who has never opened the site can picture it exactly: what is on screen, which files draw it, how it moves, and what it says. Everything below is taken from the shipped code and assets (`preview/src/sections/hero-steps/`, `preview/src/lib/content.js`, `preview/public/media/`) as of 14 Nov 2026.

Live preview (private link, desktop and phone): https://the-aipreneurs-preview.vercel.app

---

## 1. Context in five lines

| | |
|---|---|
| Brand | **The AiPreneurs**, an AI services agency for D2C (direct-to-consumer) brands, India. Five services: Build, Automate, Converse, Grow, Create. Founder: Rohit Khatri (Senior PM at Microsoft). Sister brand: AiPreneurs School (green identity). |
| Logo | The mark is three right-pointing chevrons `»»»` ("forward motion"). The agency colour is **ember orange `#FF4A12`**; the mark itself is white on black or green `#007049` on white, never orange. |
| Page | One landing page (home) plus a contact page. Dark "night" scheme by default, with a white "paper" scheme for a few moments. |
| Stack | Vite, vanilla JS, GSAP (ScrollTrigger, SplitText, matchMedia), Lenis smooth scroll, prerendered HTML. No WebGL. Fonts: **Clash Display** (titles, weight 600) and **Schibsted Grotesk** (body); labels use the system monospace. |
| Concept | **"Three Steps Ahead."** Because the logo is three chevrons, every big change on the site happens as a chevron-shaped wipe moving left to right. The hero is the signature version: three scroll-driven chevron wipes that carry the visitor from "today" to "next" to "ahead". |

---

## 2. What the visitor sees, scroll by scroll (desktop, 1440 × 900)

The hero is a **sticky full-screen stage inside a 300 vh scroll runway**: the picture stays pinned while the visitor scrolls three screen-heights, and the scroll position drives the animation. There are **four full-screen frames** (three photographs and one white frame) and **three chevron wipes** between them.

### Arrival (before any scroll)

1. **Preloader** (first visit only, 1.2–2.9 s): black screen with a grey ghost of the logo mark. The three chevrons fill white one by one as real things become ready (HTML parsed, display font loaded, hero image decoded). Then the middle chevron grows to full screen height and the black splits along its edge, so the page "arrives through the logo". Any wheel, touch or key skips to the exit. An 8 vw ember blade rides the right panel's edge.
2. **Frame 1 lands**: the picture arrives from `scale 1.14, x −3 vw` to rest over 1.1 s, and the title lines rise in (masked lines, rotate 6° → 0°, staggered 0.1 s).
3. **The cloud loop fades in** over the still about 2 s after load (desktop always; phones only on a fast connection with Save-Data off), so the clouds start drifting. It pauses as soon as the visitor scrolls past 6 % of the runway.

### Frame 1 · "Today" (runway 0–6 % hold, visible until the first wipe finishes at 32 %)

| Element | Exactly what is there |
|---|---|
| Picture | **F1, daylight.** Three colossal glass towers shaped like forward-leaning chevron blades stand in a row on a rocky headland at the mouth of a bay. Blue sky with large white cumulus clouds, green-brown hills across the water, the faint silhouette of a red suspension bridge far behind (San Francisco feel), calm blue-green water in the lower third. Camera at water level looking slightly up. Full-bleed, `object-fit: cover`. |
| Motion in the picture | The Seedance cloud loop (same camera, clouds drift, 6.8 s, looping) plays over F1 until the visitor scrolls. |
| Scrim | Dark gradient from the bottom (52 % black at the bottom to transparent at 58 % height) and a light one from the top (28 % black), so white type reads on the sky and water. |
| H1 (giant title) | **"Find out where AI fits your brand."** White, Clash Display 600, size `min(8.4vw, 15svh)` (≈121 px at 1440 wide), line-height 0.86, letter-spacing −0.035 em, bottom-left, two lines, max width ≈13 em / never under the CTA column. This is the real `<h1>` (visually hidden sentence plus aria-hidden visual layers so the wipe edge can cut through the letters). |
| Kicker (top-left, under the header) | **"AI services agency for D2C brands"** in Clash Display 500, white, about 17–26 px. Below it sits the **chapter tag**: the real logo mark with n chevrons lit plus a word (Today / Next / Ahead). On frame 1 the tag is hidden, because the header already shows the logo. |
| CTA block (bottom-right, max 300 px, right-aligned) | Sub-line **"Free 30-minute call for your brand, ads or workflows."** (Schibsted, 16–18 px) and the button **"Book a free audit ›"**: an ember `#FF4A12` pill with black text (the only ember button in view). |
| Header (fixed, above everything) | White `»» AiPreneurs` wordmark left, nav, and the same ember CTA right. Hides on scroll down, returns on scroll up. On phones the header CTA is dropped (logo + Menu only). |
| Cursor | A frosted 86 px disc follows the pointer with the label "Scroll" while over the hero. |

### Wipe 1 (runway 6–32 %) · day → golden hour

An **8 vw-wide ember blade** (`#FF4A12`) shaped like the logo's chevron edge sweeps from the left edge to the right edge. Everything left of its leading edge is **Frame 2**; everything right of it is still Frame 1. The edge geometry is the mark's own: apex at 34.8 % of the height, top point 0.204 H behind the apex, bottom point 0.254 H behind it. The incoming frame also moves for depth (`xPercent −6 → 0`, `scale 1.1 → 1`), the outgoing frame grows to `scale 1.06`, and the incoming title slides in from 5 vw to 0. Easing `power1.inOut` inside the scrub, so the blade has weight and a readable hold at each end.

### Frame 2 · "Next" (hold 32–40 %)

| Element | Exactly what is there |
|---|---|
| Picture | **F2, golden hour.** Same camera, same towers. Warm amber-to-blue sky, sun low from the left, orange light on the glass facets and the cliff, clouds lit gold, soft haze over the bay. |
| Title | **"See it working before you decide."** White, same type and position as frame 1. |
| Chapter tag | Visible: mark with two chevrons lit + the word **"Next"** (the word slides up and out, the new one rises in). |
| Scrim, kicker, CTA | Same as frame 1 (dark scrim, white ink). |

### Wipe 2 (runway 40–66 %) · golden hour → ember sunset

A **16 vw-wide blade** with a horizontal gradient from cream `#FFF3E8` through `#FF9A4D` to ember `#FF4A12`: the "sunset frame" of the whole page, the one moment where orange is allowed to fill a large area. Same geometry and depth as wipe 1. When the blade passes 50 % the UI ink flips from white to black.

### Frame 3 · "Ahead" (hold 66–72 %)

| Element | Exactly what is there |
|---|---|
| Picture | **F3, ember sunset.** Same camera. The whole sky is orange-red with glowing coral clouds, the sun behind the middle tower, the water pink-orange, the cliff in warm shadow. |
| Scrim | A light ember scrim from the bottom (`rgb(255 154 77 / .85)` to transparent at 58 %), so black type reads on the bright lower third. |
| Title | **"Stay three steps ahead."** in **black**, same type and position. |
| Chapter tag | Three chevrons lit + **"Ahead"**. Kicker, sub and CTA now in black ink (CTA stays ember with black text). |

### Wipe 3 (runway 72–94 %) · sunset → white

An **8 vw ember blade** sweeps across and reveals the white frame. The header switches to the "paper" scheme (green wordmark) and the sub-line fades so the CTA stands alone.

### Frame 4 · the white frame (hold 94–100 %, end of the hero runway)

| Element | Exactly what is there |
|---|---|
| Background | Pure white `#FFFFFF`. |
| Decoration | The real logo mark, enormous (128 svh tall), in ember `#FF4A12`, bleeding off the right edge, slides in from the right. |
| Eyebrow | **"Free AI growth audit"** in ember-red text `#C42A06`, Clash Display 500, 24–44 px. |
| Giant line | **"30 minutes"** in black, Clash Display 600, `min(15.5vw, 34svh)` (≈223 px), one line, rises in with the same masked-line animation as the H1 at 88 % of the runway. |
| Items | **Your store · Your ads · Your workflows**, each with a small ember chevron bullet, 22–42 px, in a row. |
| Plan line | **"You leave with an action plan."** Schibsted, body size. |
| CTA | Still the same ember "Book a free audit" pill, bottom-right. |

After 100 % the stage unsticks and the page continues into the next section (a scroll-driven statement: "You have seen what AI can do." → "Your team still does the manual, day-to-day work?" → "Talk to us…" → the founder line → "Take manual work off your team."), followed by the five services, cases, process, founder, FAQ and footer.

---

## 3. Progress map (percent of the 300 vh runway)

| Desktop | Phone (280 vh runway) | What happens |
|---|---|---|
| 0–6 | 0–6 | Hold F1 + H1; cloud loop plays |
| 6–32 | 6–32 | Wipe 1 (ember blade 8 vw / 9.5 vw): F1 → F2, title 1 → title 2 |
| 32–40 | 32–42 | Hold F2 |
| 40–66 | 42–66 | Wipe 2 (sunset blade 16 vw / 24 vw): F2 → F3, ink flips to black at 50 % |
| 66–72 | 66–74 | Hold F3 |
| 72–94 | 74–94 | Wipe 3 (ember blade 8 vw / 9.5 vw): F3 → white, header goes green |
| 88 | 88 | "30 minutes" line rises (reverses on the way back up) |
| 94–100 | 94–100 | Hold white |

Scrub: `true` (locked to scroll) on desktop, `0.25` s lag on phones. Chapter word changes at 40 % and 72 % (42 % / 74 % on phones).

---

## 4. Assets

All in `preview/public/media/`. Same camera and geometry across the three stills; F2 and F3 were made from the F1 master by relighting. Nothing is stock.

| File | Size | Pixels | Used for |
|---|---|---|---|
| `hero-f1-2400.webp` | 388 KB | 2400 × 1340 | F1 daylight, desktop; the LCP image, in the HTML with `fetchpriority=high` |
| `hero-f1-828.webp` | 65 KB | 828 × 462 | F1 small desktop source |
| `hero-f1-phone-crop-828.webp` | 134 KB | 828 × 1484 | F1 on phones (9:16 crop, towers centred) |
| `hero-f2-2400.webp` / `-828` / `-phone-828` | 328 / 71 / 137 KB | as above | F2 golden hour (lazy: fetched after load or on first scroll, then decoded) |
| `hero-f3-2400.webp` / `-828` / `-phone-828` | 390 / 70 / 146 KB | as above | F3 ember sunset (lazy, same way) |
| `hero-1080.mp4` | 2.7 MB | 1920 × 1072, 24 fps, 6.8 s, loops | Cloud loop over F1, desktop > 1300 px wide |
| `hero-720.mp4` | 1.07 MB | 1280 × 714 | Cloud loop for narrower screens and phones (phones: only on 4G-class connections without Save-Data) |

Each frame carries an inline blurred LQIP as its background, so a blade never meets an empty frame. Alt text of F1: "Three chevron-shaped glass towers on a rocky headland above the sea, in daylight."

---

## 5. Colour and type tokens used in the hero

| Token | Value | Where in the hero |
|---|---|---|
| `--metal` (ember) | `#FF4A12` | CTA pill, blades 1 and 3, chevron bullets, the giant mark on the white frame, chapter-tag lit chevrons |
| Band ramp `--band-0 … 4` | `#FFF3E8`, `#FF9A4D`, `#FF4A12`, `#E01A0F`, `#6E0416` | Blade 2 gradient (band-2 → band-1 → band-0); F3 scrim uses band-1 |
| `--ember-text` | `#C42A06` | "Free AI growth audit" eyebrow on white |
| `--on-metal` | `#000000` | Text on the ember pill |
| `--paper` | `#FFFFFF` | Frame 4 |
| Night | `#000000` | Hero background under the frames |
| `--accent-line` (mint) | `#B7E2C7` | Hairlines and labels elsewhere; the parent School kit colour |
| Title | Clash Display 600, `min(8.4vw, 15svh)`, lh 0.86, ls −0.035 em | Frames 1–3 |
| Big line | Clash Display 600, `min(15.5vw, 34svh)`, lh 0.92, ls −0.04 em | "30 minutes" |
| Body | Schibsted Grotesk 400, 16–18 px | Sub-line, plan line |
| Labels | system mono, 11–13 px, uppercase, tracked | Scroll chip, cursor label |

Rule from the design direction: ember covers less than 10 % of any viewport except during wipe 2 (the sunset frame).

---

## 6. Phone version (390 × 844)

- Same four frames, same three wipes, same copy, in a **280 vh** runway (about 440 px of scroll per stroke, one firm flick each).
- Pictures use the 9:16 phone crops (towers centred); the cloud loop, when it plays, is positioned at `73 % 50 %` to match the crop.
- Title at **15 vw** (≈58 px), line-height 0.9, bottom 196 px, with a soft text shadow; the sub-line (14 px, max 30 characters per line) and a **full-width** ember CTA sit under it at bottom 76 px.
- Kicker 15 px. Chapter tag as on desktop.
- Blades 9.5 vw / 24 vw / 9.5 vw; full depth movement kept.
- A **"Scroll ›" chip** sits bottom-centre (44 px tall, mono label, chevron nudging right every 1.4 s); it disappears after 24 px of scroll.
- Stronger scrims under the title (78 % black at the bottom), because the towers sit behind the type.
- White frame: "30 minutes" at 21 vw over two lines, items stacked, the giant mark half off-screen at the right.
- No header CTA on phones (the hero CTA, a sticky bar and the menu sheet carry it).

---

## 7. Accessibility and fallbacks

- One real `<h1>` ("Find out where AI fits your brand."), visually hidden; the visible titles are `aria-hidden` layers so the edge can cut through the letters.
- `prefers-reduced-motion`: no runway, no wipes. F1 with the title, then the white frame stacked below in normal flow. F2, F3 and the loop never load.
- No JavaScript: same stacked layout.
- Video is muted, `playsinline`, `preload="none"`, never autoplays on slow connections, pauses whenever the hero scrolls.
- Performance budget: animation code for the hero ≈1.8 KB; LCP is the F1 still in the HTML; F2/F3 load after `load` or on the first touch/scroll, whichever comes first, then `img.decode()`.

---

## 8. The copy, verbatim

```
Kicker:        AI services agency for D2C brands
Chapters:      Today · Next · Ahead
Title 1 (H1):  Find out where AI fits your brand.
Title 2:       See it working before you decide.
Title 3:       Stay three steps ahead.
Sub-line:      Free 30-minute call for your brand, ads or workflows.
CTA:           Book a free audit
White frame:   Free AI growth audit / 30 minutes / Your store · Your ads · Your workflows / You leave with an action plan.
```

Facts behind the copy: the free 30-minute call and the audit come from the agency's own policies and offer documents. Titles 2 and 3 were draft lines approved in the owner review of 31 Oct 2026.

---

## 9. Where it stands (for anyone proposing changes)

- The structure (sticky stage, three chevron wipes, the white "30 minutes" frame, the CTA placement, the phone behaviour) is built, tested on desktop and phone, and live on the preview link.
- **Open issue from the owner:** frames 2 and 3 are the same towers at different times of day, and they do not say anything that the headings say. The owner wants the first three scrolls to tell a **"before AI in your brand → what we change → after us"** story, and is happy for the existing tower film to be the "after" (scroll 3).
- Directions already tried and parked: the towers drawn as a blueprint and built floor by floor (scroll 1–2) cutting to the film; loose "work cards" snapped into order by the chevron edge; one persistent scene going from grey and still to lit and moving; the towers as a line sketch opening slot by slot onto the photo. None felt right to the owner.
- Fixed constraints for any new idea: keep the chevron-edge grammar (left to right, the mark's own angle); the ember colour stays an event, not a background; the logo is never drawn in ember; no WebGL; the phone gets the same motion feel in the same pass; no invented facts, numbers, reviews or client names; new paid media (AI image or video generation) only after the owner approves the cost.
- Files to touch for a rebuild: `preview/src/sections/hero-steps/section.js` and `section.css`, copy in `preview/src/lib/content.js` (`hero`), the wipe helper in `preview/src/lib/chevron.js`, tokens in `preview/src/styles/tokens.css`.
