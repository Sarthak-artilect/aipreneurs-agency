# Mobile motion parity

**The law:** every signature moment, scroll animation and interaction designed for desktop has a phone version that gives the same feeling. The phone version is planned in the motion plan, built in the same pass, and measured before a page can ship. Most visitors see the site on a phone, so the phone is never a degraded copy. (Owner rule, 2026-10-28: "all the animation and motion we are making should give the same feel on mobile … take care of this in every project".)

Same feel means the same story beat, the same payoff frame and the same brand moment, in roughly the same time. It does not mean the same technique: a pinned 3-column stage may become an inline scene per card.

## 1. Translate, don't delete

| Desktop pattern | Phone translation (same feel) | Never on the phone |
|---|---|---|
| Pinned stage beside scrolling rows (scrub) | An inline stage per row/card that plays its scene when ≥ 50 % in view; or a short sticky panel ≤ 40 % of the screen with its own scene | A shrunken copy of the desktop stage; pins taller than the screen |
| Horizontal pinned travel | Native swipe rail with scroll-snap, a progress dot row, and the same reveal per card as it snaps in | Scroll-jacked sideways travel |
| Hover reveals, cursor followers, magnetic buttons | In-view reveals (play once at 40–60 % visibility) and tap states; press feedback (scale .97) | Content only reachable by hover |
| Parallax layers | Same layers, 30–50 % of the travel, `transform` only | Background-attachment fixed; full-strength parallax |
| Mouse-driven 3D tilt / WebGL | Device-free version: scroll-driven tilt, or a pre-rendered loop (poster first) | Gyroscope permission prompts; heavy WebGL on load |
| Kinetic headline word swap | Same swap, line-wrapped in its own column so long words never collide | Fixed-width boxes sized to desktop words |
| Scroll-scrubbed video | Short muted loop that plays only while in view, poster as the still | Scrubbing a large MP4 |
| Multi-step scene timelines (sketch → real) | Same timeline per scene, triggered in view; replay on re-entry; tap to replay | Stripping the scene down to a static icon |

## 2. Budgets (phone, CPU slowed 4×)

| Measure | Pass |
|---|---|
| Section motion on phone vs desktop | No section that moves on desktop is still on the phone; overall pixel motion ≥ 60 % of desktop |
| Smoothness while scrolling | ≤ 10 % of frames over 50 ms |
| Layout stability on load | CLS ≤ 0.1 |
| Overflow | 0 px horizontal at 390 px |
| Reduced motion / Save-Data | Every finished frame visible; nothing left at opacity 0 |
| Weight | Animation JS for a page ≤ 25 KB gzipped beyond GSAP; video only where the plan names it, never in the first viewport on a phone unless it is the LCP poster |

Animate `transform`, `opacity`, `clip-path` and SVG stroke only. Pause anything off-screen. Use `gsap.matchMedia()` (`mm` in the starter's `lib/motion.js`) for the phone variant so both variants live next to each other in one section file. Starter helper for the most common translation: `playInView(el, build)` plays a scene timeline when ≥ 50 % in view, pauses off-screen, replays on re-entry and on tap, and shows the finished frame in reduced motion.

## 3. Where it happens in the workflow

| Stage | Who | What |
|---|---|---|
| Direction (art director) | `dev-art-director` | Every signature moment is drawn for 390 px first, then expanded to desktop. |
| Motion plan | `dev-motion-director` | Every moment gets a **Phone translation** row: technique at < 768 px, trigger, duration, payoff frame, reduced-motion frame. A moment without one is not done. |
| Build | `dev-builder` | Builds desktop and phone variants in the same pass (`gsap.matchMedia`), then runs the parity tool before handing over. |
| Critique | `dev-critic` | Runs the parity tool; any ✗ is a HIGH fix; rubric "Mobile experience" can't score above 2 while the gate fails. |
| Before launch / port | owner session | Runs the tool on the real store or dev theme URL (Shopify sections, third-party scripts and headers change behaviour). |

## 4. The tool

```
node engine/tools/motion-parity.js <slug> [page...]                 # client preview: builds, serves, measures
node engine/tools/motion-parity.js --out <dir> home=https://…       # any URL: live site, Shopify dev theme
  --steps 12  --throttle 4  --no-calm
```

It scrolls desktop (1440×900) and an emulated phone (390×844, touch, CPU slowed 4×) through the same stops, logs which section every style/transform/SVG change and CSS animation lands in, measures pixel change per section, records frame times during a thumb-speed scroll, load CLS and overflow, then runs a reduced-motion pass. Output: `audit/motion-parity/<page>.json` and a desktop | phone filmstrip `<page>.jpg`. Exit code 1 on FAIL.

Validated 2026-10-28: theaipreneurs.school home PASS (ratio 1.17, 0 % long frames); a test page with a desktop-only animation FAILs and names the section.
