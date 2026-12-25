# Handoff — Sarthak Dhama (portfolio and services site)

_Last updated: 2026-11-29_

## Where we are
**Stages 0–5 are done. The site is at the owner gate: nothing is built until Sarthak approves the sell plan and picks one of three looks.** A new site (`ENGINE.json` → `mode: new`): the fact source is `clients/sarthak-dhama/BRIEF.md`, the content is in `clients/sarthak-dhama/intake/`.

| Stage | State |
|---|---|
| 0 Intake (folder, repo, engine copy) | ✅ |
| 1 Brief filled (no ★ row open) + reference crawled, probed and captured (heynesh.com) | ✅ |
| 2 Scaffold: one page (`home`), built and snapped once, `noindex` | ✅ |
| 3 PM brief: `service-lead-gen`, page type `landing`, 7 measured risks, team of 3 | ✅ |
| 4 Team: reference teardown, benchmark of 6 solo sites + 8 design references, conversion spec | ✅ |
| 5 Sell plan (`pm-check` PASS) → three concepts → motion plan → PM sign-off | ✅ (see "Sign-off" below) |
| ⏸ Owner gate: approve the sell plan, pick A, B or C, answer the short questions | **waiting on Sarthak** |
| 6 Build loop (one page) | |
| 7 Checks and screenshots (no founder pitch: this is his own site) | |
| 8 Owner review + refine | |
| 9 Feed learnings back to Revamp-Engine | |

## What the gate holds
| File | What |
|---|---|
| `clients/sarthak-dhama/design/SELL-PLAN.md` | Who lands, the first phone screen, 9 sections in order with sizes and acceptance checks, the open questions. Status `draft` |
| `clients/sarthak-dhama/design/DESIGN-DIRECTION.md` | §0: three concepts side by side (A Real Status, recommended · B Map to Machine · C One Lamp). §1–§5 written in full for A; "If the owner picks B or C" says what changes. Status `draft` |
| `clients/sarthak-dhama/design/CRO-SPEC.md` | Verified facts with file and field, placeholders, the baseline, must-have elements |
| `clients/sarthak-dhama/research/` | `heynesh-teardown.md`, `service-lead-gen-references.md`, probe JSON and filmstrips |
| Gate page for Sarthak | A private artifact: the plan as one table, the page drawn to scale, the three looks as phone sketches, the questions as options. https://claude.ai/artifact/GuB8VhyFAYphyBm8vyG2qp (source was in a session scratchpad: read it with the Artifact tool before changing it) |

## The plan in one line per section (phone screens)
Header 0.1 → hero 0.7 (portrait, positioning line as the headline, LIVE proof line, **Book a call** + See work) → service row 0.2 (7 names as links; an addition he may strike) → My path 0.8 (3 dated rows from the CV) → Selected work 1.7 (14 numbered rows, live first, stamps; the signature moment) → What you get 0.8 → Services 1.9 (7 cards, "Scoped before priced") → FAQ 0.8 → contact and footer 0.9. **7.9 screens**, Book a call on every screen, nothing pinned.

## Sign-off
**The PM signed off the direction on its third look (commit `f129d50`): it keeps the plan's order, sizes and first phone screen.** `pm-check` PASS, planned length 7.9 screens.

| Look | Result |
|---|---|
| 1 | Not accepted: Selected work 10 px over its cap once the status strip is counted; the service links' spacing not written down |
| 2 | Not accepted: on a 390 px phone the stamp and the service tag of rows 05 and 06 cannot share a line. The PM raised Selected work from 1.6 to 1.66 screens in the plan; the art director gave those two rows a second line (104 px each) in `02781c0` |
| 3 (scoped to that change) | Accepted. Selected work 1,376 px (cap 1,400), first service card at 3,538 px = 4.2 screens (gate 3,700), page 6,260 px = 7.4 screens designed |

## Decisions made (owner, 2026-11-29)
| Decision | Answer |
|---|---|
| Playbook | `service-lead-gen`, gates as they are, plus: Book a call on the first phone screen |
| Book a call | Opens WhatsApp. **Number not sent yet.** Until then every Book a call opens an email to `person.email`; one `[WhatsApp number needed]` tag under the hero button |
| Prices on the service cards | None: "Scoped before priced" |
| Timeline | Included, only from his CV (`intake/timeline.md`) |
| Look | The art director proposes three concepts |
| Left out | Testimonials, client logo strip, hero stats |
| Hosting | Private preview, `noindex`. No public domain, no paid image generation without his OK |

## Waiting on him (short options, all in `SELL-PLAN.md` → "Open questions for the owner")
1. Approve the page order · 2. Pick A, B or C · 3. Keep or strike the service row on screen 1 · 4. The WhatsApp number · 5. The AiPreneurs capture: top crop only (default) or the full page (it shows the store's own figures and four large companies' logos) · 6. Newsletter: 3 sent (his line) or 4 (the newsletter's log) · 7. My path: university name, job title · 8. A reply time.

## After his answers
1. Record them in `BRIEF.md` → "Decisions recorded", set `status` to `approved` in `SELL-PLAN.json` and on the direction's status line. If he picks B or C: re-run the art director and the motion director for §1, §2, §4 and the hero composition only, then the PM sign-off.
2. Build: workflow `revamp-loop` with `{ slug: "sarthak-dhama", pages: ["home"], maxRounds: 2 }`, here or as Run B at claude.ai/code (prompt in `clients/sarthak-dhama/CLOUD-BRIEF.md`).

## Gotchas
- **Never edit `01_Projects/Portfolio` or `sarthak-work-site`.** Content was copied from Portfolio read-only.
- **A session started in `Revamp-Engine` runs its agents there.** The stage 3–5 run passed the site's absolute path to every agent through the workflow's `instruction`. Start the build from inside this folder (`/revamp sarthak-dhama`) or do the same.
- The CV PDF is not in this repo on purpose (phone, personal email, city, uncleared figures). `intake/timeline.md` is the only timeline source.
- `reference/heynesh/capture/` keeps the sheets, the report and the page text; the reference's own JS, CSS and frames are git-ignored. Nothing from it goes into the preview.
- **Probe misses on a landing page** (for stage 9, `LEARNINGS.md`): `sell-probe.js` and `cro-probe.js` did not see a "Book a Call" link in a sticky header, `cro-probe` has no booking words, and `sell-probe` counts a sticky bar only at the bottom of the screen. Read every probe number against its filmstrip. `cro-probe` item 19 (bag) is judged by hand on a landing page.
- Engine templates still assume a store on a new site: `CLOUD-BRIEF.md` (collection, product, pitch pack) and the first `HANDOFF.md` ("crawl a new site"). Both were rewritten by hand here.
- The first PM sign-off died on a DNS drop; the workflow was resumed with `resumeFromRunId` and reused the eight finished agents.
