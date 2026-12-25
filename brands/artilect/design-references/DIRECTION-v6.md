# v6 "Pressed Open, own logo": owner changes on top of v5

Owner review of v5, 2026-11-10. Liked: the hero concept and motion, the typography, the Interior Design drawing → photo, Sustainability's base. Everything in `DESIGN-DIRECTION.md` (v5) stands unless this file changes it. Keep the v5 owner gates: warm and bright, no dark grounds, no veils over photos, no arches/gates, film plays from the HTML, no client photo graded.

## 1. Hero: the real Artilect logo, not set type
- Replace the ARTILECT type on the plate with the **actual logo** (`public/img/brand/artilect-logo-dark.svg`, viewBox 666.2 × 77.6, 8 glyphs, the A in logo teal `#00C09F`, the rest `#0A0A0A`). Inline the SVG and split it into 8 glyph groups by x position, so each glyph can take the v5 press (scaleY from the baseline, staircase lift on scroll, the one breath at ~1.4 s). Same timings, same feel as v5.
- At rest, the logo is never distorted: proportions and colours exactly as the file. Distortion is allowed only while it moves.
- Size: as big as the frame allows. On desktop, full width edge to edge (the gutter or a slight bleed). The plate's height follows the logo, and the film takes the rest of the first screen.
- Phone: the logo at full width is only ~45 px tall. Get size without distorting it. Try the logo rotated 90° and running up the plate's full height (reading bottom to top) at about 90–100 px wide, beside or over the film strip. If that fails by eye, use full width and accept the size. Motion parity: the same press and staircase feel.
- Plate ground: a token `--plate`. The logo's teal A clashes with apricot, so build the plate in **sand `#E8D7BE`** by default. Also save a 3-option board at `audit/after-v6/hero-grounds.jpg` with first-screen frames on apricot, sand and cream, desktop and phone, so the owner can see the choice.
- The h1 and "Start a Project" stay where v5 put them. The chip and film are unchanged.

## 2. Headings: logo teal, not orange or terracotta
- The display headings (the three service names, LET'S DESIGN WHAT'S NEXT) use **logo teal `#00C09F`**, not terracotta.
- Newsreader headings (h2: Selected work, How we deliver, Project films, Trusted by, etc.) use a **deep logo teal** at AA contrast on cream and sand (about `#00806B`; check it is ≥ 4.5:1 on both).
- Display teal on cream is about 2.1:1. That is acceptable only at ≥ 80 px and weight ≥ 700; verify that is true at 390.
- Buttons stay Kiln `#C93F16` with a white label. Rules stay ochre, body text umber.
- Typography stays as v5: Bricolage Grotesque + Newsreader.
- Enquiry bookend: match the hero. Use the same `--plate` ground, teal display line, and the same press.

## 3. Project Management: "Site walk", markup → handover
- Interior Design's drawing → photo works because the media *is* the service. Do the same for PM: a **built photo with a site-inspection markup layer that resolves into the clean handover photo** on scroll.
- Photo: one real built photo from `site/public/media/completed/` that has visible detail (ceiling, joinery, counter, finishes). Candidates are `chicago-02.jpg` (counter, pendants, ceiling slats) and `pittsburgh-01.jpg` or `salt-abha-02.jpg`; pick by eye. Bright and untouched.
- Markup layer: SVG over the photo, in kiln and teal hairlines, like a designer's site redline:
  - dimension lines with ticks on a counter or joinery edge
  - a circle around a finish detail
  - an alignment line on the ceiling
  - 4–5 numbered pins whose labels come only from `source/content/design-pm.md`: "Submittal review", "Site inspection · 1–2× a week", "NCR within 24 h", "Snag register", "Snag sign-off"
- Scroll order: the markups draw in one by one and pins land. Then each pin turns into a tick, the markup lines retract, and the photo stands clean, with the caption "Handover".
- Scroll-scrubbed, about the same runway as the ID drawing (not longer).
- Phone: the same sequence, with fewer pins (3) placed so the labels don't collide.
- Caption: `<Project, City> · Built`. Never say Artilect project-managed that site; the markups are a process illustration. Add a code comment and a line in `audit/fact-questions.md`: "Q: confirm Artilect ran PM on <project>, or keep it as an illustration."

## 4. Sustainability: more than one frame, the Green Thread
- Keep the Saars Green film.
- Add a scroll sequence where a **teal thread line** runs through the seven Green Thread disciplines from `source/content/sustainability.md`:
  1. Strategy
  2. LEED ID+C Feasibility
  3. Design-Stage Advisory
  4. Material & Finish Review
  5. Contractor Coordination
  6. Documentation & Certification
  7. Brand-Rollout Framework
- As the thread reaches each discipline, the media frame changes to the next of several bright frames.
- Frames: the Saars Green renders `site/public/media/renders/saars-01…06.jpg` (bright, planted) plus the film. **Do not use `site/public/media/sustainability/*`: they are all near-black** (owner gate: no dark).
- Labels: "Saars Green · Concept". No LEED, certification or sustainability claim about any shown project.
- Desktop: thread horizontal or along the left. Phone: vertical thread, same feel.
- Runway: modest, at most about 1.5 screens pinned. v3 was rejected partly for long pinned runways.
- Fact question for the owner: "Which projects had sustainability or LEED advisory? We can show them here once named."

## 5. Selected work: stacking plates, scroll and stop
- Reference: the "cases" stack on The AiPreneurs revamp (`../the-aipreneurs-revamp/clients/the-aipreneurs/preview/src/sections/cases/`). Take the behaviour, not the look:
  - each plate rides up over the last and sticks
  - the one beneath scales back a little
  - scroll, stop, read, scroll
- Artilect's version:
  - 5 plates, one per v5 project (lead plus rail).
  - Each plate is a large bright photo with a cream or sand caption band: the plate number in teal display figures, the project name, place and sector, and the Built label only where v5 already had it.
  - Use no darkening shade on the plate beneath (owner gate: no veils). It scales to about 0.94 and its photo eases in a slow zoom.
  - Each plate links where v5's items linked.
- Phone: the same stack with the CSS sticky approach and the plate-taller-than-screen fit. `scrub: .25` on phone, `true` on desktop.
- Keep "View all projects" after the stack. The sectors and capabilities lines stay.

## Gates for this round
Run the probe, motion parity, a fresh critic with the shock and premium tests, the fact-checker, and Lighthouse mobile. The hero film must still autoplay (P1).
