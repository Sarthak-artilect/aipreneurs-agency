# Service pages audit: hand-off from the homepage

Audit only. These pages will not be rebuilt. The point is to make sure the homepage hands off to them coherently.

Heights come from `audit/before/*.png`. Links and form fields were read from the DOM at `http://localhost:3457`. Content is from `client/source/content/`.

---

## 1. At a glance

| | `/interior-design` | `/design-pm` | `/sustainability` |
|---|---|---|---|
| Height 1440 / 390 | 8,404 / 10,022 | 7,715 / 10,815 | 13,479 / 21,216 |
| Words | 430 | 425 | 1,245 |
| Register | Dark full-bleed hero, then white. Closest to home | White, type-only hero, no image | Own dark green world, interactive Green Thread, packages |
| H1 | "Spaces that elevate experience." | "Design-Led Project Management. Delivered." | "Sustainability is not a final checklist." |
| Says what it is in H1 | No | Yes | Yes, with eyebrow |
| Primary CTA | See our work → `/work` | Talk to the studio → `/contact` | Start a feasibility review → `/contact` |
| Closing band | "Let's design what's next" | "Protect your design intent on site." | "Let's make your next project more responsible." |
| Links to project pages | Yes, 6 | No, tiles unlinked | No |
| Links to the other two services | None | None | None |
| Proof strength | Real projects, 5-step process with days | Concrete: 24h NCR turnaround, 1–2× visits a week, MIR/NCR/register documents | Deepest: LEED AP ID+C lead, Green Thread, packages, market data |
| Structured data | `Service` | `Service` | `Service` |

Screens: `audit/before/interior-desktop.png`, `pm-desktop.png`, `sustainability-desktop.png`.

---

## 2. Content quality

| Page | Strong | Weak |
|---|---|---|
| Interior | Process with durations, 6 linked projects, sector list | Opening, process, "Let's design what's next" and studio statement closely repeat home. Thinnest story of the three, yet the core service |
| PM | Sharpest positioning on the site: "We are not construction managers. We are not MEP coordinators." Specific, checkable mechanics | No labelled on-site evidence: "Selected visuals" alt text calls all six tiles renders. One of them, `calidus-bahrain/03.jpg`, is shown on home as "Built work · On site". Same statement and same metrics appear twice on the page |
| Sustainability | Best content on the site. Problem → framework → process → credential → packages → markets | 21,216 px on mobile. Market figures are attributed only to "GCC market studies" and "UAE industry reporting" (`data/sustainability.ts`), with no citable source |

---

## 3. Coherence with the homepage

| Check | Finding | Status |
|---|---|---|
| Card promise matches page | All three cards describe their page accurately | Pass |
| Service naming | Home "Project Management", page "Design-Led Project Management", route `/design-pm`. Acceptable | Pass |
| Scent from card to page | Identical plain cards lead to three very different worlds. Card 03 gives no hint of the green register or LEED lead | Weak |
| Proof carried on the card | PM numbers, Girish Mishra and LEED AP are not surfaced on home | Weak |
| Word "capabilities" | Home: the three services. `/interior-design`: its three sub-offers | Conflict |
| Word "process" | Home "Our process" is the interior process. PM has its own 5 steps, Sustainability 6 | Conflict |
| Identity line | Every page ends "· Sustainability" in the band, "· AI" in the footer | Conflict |
| Closing | PM and Sustainability close with their own line, then the generic footer line | Conflict |
| Transition | About 1.7 s loader on each hop, measured home → interior | Owner approved, note the cost |

---

## 4. CTA and enquiry hand-off

Every path ends at the same generic form: First Name, Last Name, Email, Subject, Message (`site/src/components/ContactForm.tsx`).

| From | Label promises | Arrives at | Gap |
|---|---|---|---|
| Home, header | Start a project | "your space, your brand, or your AI ambitions" | AI wording, no service context |
| Interior | Start a project | Same | No sector or location field |
| PM | Talk to the studio | Same | Label differs, form does not |
| Sustainability | Start a feasibility review | Same, with a note to mention "sustainability" in the message | User must do the routing by hand |
| `/contact` title | "Start a project or request a demo" | AI-era leftover | No demo exists in the live offer |

---

## 5. Issues

| ID | Sev | Issue | Evidence | Fix |
|---|---|---|---|---|
| S-1 | High | All enquiries land on one form with no service context, so the promise of a feasibility review is not honoured | `ContactForm.tsx`, `contact.md` | Add `/contact?service=...` from each CTA and one optional Service field. Small change, not a rebuild |
| S-2 | High | Contact page still sells AI: "AI ambitions", "request a demo" | `contact.md`, `site/src/app/contact/page.tsx:9` | Replace after the owner decision on H-2, also in FAQ and About |
| S-3 | High | Service pages do not link to each other, although the homepage sells "one studio" | DOM link lists, §1 | Add a small cross-link strip above the contact band, or fix through the footer Services column (H-4) |
| S-4 | Medium | Interior H1 names no service. Title "Interior Design — Studio" is odd | `pages.csv` | Title and H1 tweak only |
| S-5 | Medium | PM has no real site evidence | `pm-desktop.png` | Ask the owner for site photos, NCR or report samples with client approval. Use a placeholder until then |
| S-6 | Medium | PM says "no MEP" while the testimonial on home praises "design and MEP services", and the drawing pack "can include MEP" | `design-pm.md`, `testimonials.ts`, `data/process.ts` | Owner to define the scope in one line: MEP in design packs, not MEP site management, if that is true |
| S-7 | Medium | "6 Certification tiers guided" while the page names 4 LEED levels | `sustainability/page.tsx`, `sustainability.md` | Owner to verify or replace |
| S-8 | Medium | Market figures (~34 %, 95.9 %, 25 %) lack citable sources | `sustainability.md` | Owner to supply sources or remove |
| S-9 | Medium | Girish Mishra is Founder & CEO on `/about` and "Sustainability Advisor" here, and home names him nowhere | `about.md`, `sustainability.md` | Align the role line. Surface him in home trust |
| S-10 | Low | PM repeats its statement and metrics twice | `pm-desktop.png` | Remove the second instance |
| S-11 | Low | Near-verbatim copy shared by home and `/interior-design` | `home.md`, `interior-design.md` | Rewrite the home side during the redesign, as the interior page is staying |
| S-12 | Low | Same OG image on all three service pages | `pages.csv` | One OG per service |

---

## 6. What the homepage should carry into each card

Sourced from existing pages only.

| Service | Scent to carry | Proof line available today |
|---|---|---|
| Interior Design | Dark, full-bleed project image | 5 steps from brief to aftercare, concept in 5–7 days |
| Project Management | Site and drawing register feel, white, precise | NCRs within 24 hours, 1–2 site visits a week |
| Sustainability | Hint of the deep green and thread | LEED AP ID+C lead, advisory from the first design conversation |
