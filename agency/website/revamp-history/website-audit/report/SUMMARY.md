# The AiPreneurs: audit of the rejected build (2026-10-31)

Bar: exoape.com, darkroomagency.com (teardowns in `research/reverse/exoape`, `research/reverse/darkroom`).
Build audited: `audit/before/home-desktop.png` (1440 x 13468), `home-mobile.png`, built `preview/dist/index.html`.
Lighthouse (`audit/lighthouse/BEFORE-SUMMARY.md`): mobile perf 98, desktop 100, CLS 0. The build is fast and clean. It is not weak technically. It is weak as a piece of design.

## Founder summary
- It reads as a tidy, correct landing page, not an agency you would pay to make you look ahead of the market.
- Almost everything is small type on black with a lot of empty black. Nothing owns the screen.
- There are no photos, no people, no client work, no video you feel. Proof is placeholders.
- The one big idea (three lines from the chevrons) is a thin diagram. It is polite, not memorable.
- Best proof of the problem: the page shows its own "[needs client input]" tags in the Work section.

## Why it feels weak (ranked)
| ID | Sev | Finding | Evidence | Fix |
|---|---|---|---|---|
| W-1 | Critical | **Proof is empty.** Work grid = 4 blank cards with dashed "[needs client input]" tags and two cards both labelled GROW. Team = mint tiles with initials "RK" and "S". An agency with no work visible loses on the first scroll. | `audit/before/home-desktop.png` y 8400-9400 and team block; built HTML has 2 `<img>`, 1 `<video>` | Hide Work until real. Put 1 hero case (even a before/after of the owner's own D2C stack) in full-bleed. Real Rohit and Sarthak portraits, cut out, large. |
| W-2 | Critical | **No imagery.** Brief chose "all imagery generated", yet the page has no photographic or rendered image at all. Chapter visuals are green hairline SVGs and CSS glows. Exoape and Darkroom are image- and film-led. | `DESIGN-DIRECTION-r2.md` 1.1 "lanes... are code"; screenshot chapters AUTOMATE to CREATE | One generated hero visual per pillar (rendered objects, light, depth), plus a real showreel loop. Imagery is the product here. |
| W-3 | High | **Scale is timid.** Hero H1 is good (about 90 px) but fills only the left 40 percent. Body, labels and lane captions are 11-16 px. Section heads ("Work", "How the audit works") are small. Award sites run type at 12-20 vw and let one word fill the viewport. | hero crop, `home-desktop.png` | Hero type to 10-14 vw, full-width, cropped by the edge. Section titles 6-9 vw. Kill sub-14 px copy. |
| W-4 | High | **Dead black space.** Hero leaves about 600 px empty below the CTA. Sections are narrow content islands in a 1440 canvas with 130 px margins and long gaps. It reads unfinished, not "calm". | hero crop y 840-1400; full page gaps around "How the audit works" | Pin and stage each section; use full-bleed bands, colour changes, overlap. No section without a visual anchor. |
| W-5 | High | **Hero concept is a diagram, not a moment.** Three thin lines and tiny labels ("product pages", "work your team does by hand") on one side. At rest it is empty; the motion plan was "reading pace" by design (law: calm, no racing). Direction 1.3(c) banned anything that feels like a showpiece. | hero crop; `DESIGN-DIRECTION-r2.md` 1.3 | Keep the lanes idea, but make it a full-screen scroll-driven film: huge chevrons, light trails across the whole viewport, WebGL or video depth. Calm the pace, not the ambition. |
| W-6 | High | **Motion is correct but invisible.** Motion gate passes (ratio 1.26, 0 percent long frames) yet section visual deltas are 0.017-0.033 on desktop. Gate measures smoothness and parity, not wow. | `audit/before/home.json` sections | Add a "does it look expensive" rubric: at least 3 signature moments (hero film, horizontal pinned services, cursor or scroll-reactive type). |
| W-7 | Medium | **Five identical service blocks.** AUTOMATE/CONVERSE/BUILD/GROW/CREATE repeat one layout (outlined word, bullets, tiny link, green line art). Repetition kills pace; huge outlined words are the only drama. | `home-desktop.png` y 4300-8000 | Vary: one full-bleed image per pillar, alternate layout, one pillar as a pinned takeover. |
| W-8 | Medium | **No personality.** Voice is clear and honest but safe ("Take manual work off your team"). No point of view, no founder face, no stat the brand owns, no joke or edge. Compare Darkroom's attitude. | `COPY-r2.md`, FAQ block | One hard opinion per section, owner's voice, Rohit on camera or in quote at scale. |
| W-9 | Medium | **Palette is one note.** Black plus dark green plus marigold CTA only. Mint tiles for team clash. No gradient, light or colour event across 13k px. | full-page screenshot | Use the kit gradients as full-section moods; reserve marigold for CTA. |
| W-10 | Low | Process (3 steps) and footer are plain lists; giant footer logo is the best moment and arrives last. | screenshot y 12800+ | Move that scale to the hero. |

## Keep (do not lose)
| Keep | Evidence |
|---|---|
| Owner-fixed H1 "Find out where AI fits your brand." and the free-audit offer | `DESIGN-DIRECTION-r2.md` header |
| Conversion logic: one CTA, sticky/repeat CTA, "opens WhatsApp", human on the call, FAQ incl. "Is the audit automated?" | `research/old-build/CONVERSION-PLAN.md`, hero crop |
| Facts only from source: Rohit Khatri (Sr PM, Microsoft Xbox), team from a Rs 200 Cr+ D2C brand; five pillars; no invented metrics | hero crop, `COPY-r2.md` |
| SEO/AEO/GEO plan, FAQ structure, prerender idea (fix heading-order h3 before h2) | `research/old-build/seo-aeo-geo-plan.md`, Lighthouse a11y note |
| Type pair Clash Display + Schibsted Grotesk, marigold #FFB224, chevron logo geometry | `DESIGN-DIRECTION-r2.md` |
| Performance discipline: 98/100, CLS 0, reduced-motion and phone parity gates | `audit/lighthouse/*.json`, `audit/before/home.json` |
| SEO 58 is staging noindex and missing robots.txt only, not a defect | Lighthouse SUMMARY |

## Top 10 fixes (impact / effort)
| # | Fix | Impact | Effort |
|---|---|---|---|
| 1 | Real faces: Rohit and Sarthak portraits, large (W-1) | Very high | Low (needs shoot or photos) |
| 2 | Remove or replace Work placeholders with 1-3 real cases (W-1) | Very high | Med (needs client input) |
| 3 | Rebuild hero as full-viewport cinematic scroll moment (W-5) | Very high | High |
| 4 | Giant type: 10-14 vw hero, 6-9 vw section heads, no sub-14 px copy (W-3) | High | Low |
| 5 | Generated hero visual per pillar plus one showreel loop (W-2) | Very high | Med-High |
| 6 | Cut dead space; pin and layer sections (W-4) | High | Med |
| 7 | Vary the five service layouts, one pinned takeover (W-7) | High | Med |
| 8 | Add signature motion (3 moments) and a "looks expensive" gate (W-6) | High | Med |
| 9 | Write a point of view into headlines, owner voice (W-8) | Med | Low |
| 10 | Use kit gradients as section moods (W-9) | Med | Low |

## Benchmark
| Site | What it does that this build does not |
|---|---|
| exoape.com | Film-scale hero, viewport-filling type, WebGL depth, page transitions (`research/reverse/exoape`) |
| darkroomagency.com | Confident attitude, big imagery, tight proof (`research/reverse/darkroom`) |
| schbang.com (India) | Client work and logos in front, people, local credibility (`research/reverse/schbang`) |
