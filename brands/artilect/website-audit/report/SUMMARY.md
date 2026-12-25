# Artilect homepage audit: summary

Full findings: `home.md` (H-n), `services.md` (S-n). Audited 2026-10-31.

## Founder summary

1. The site looks like a premium studio. Keep that.
2. It does not say clearly what you sell.
3. The first screen names Interior Design, then an AI division. PM and Sustainability are absent.
4. The AI page has been hidden since August, yet AI is still in the hero, footer, Google title and description.
5. The three services appear as small text cards, about 3 % of the desktop page, with no images.
6. Your best proof, real built work, starts about two-thirds of the way down.
7. Clients and testimonials sit far apart, and "Let's design what's next" appears twice in a row.
8. On a phone the page is 19 screens long.
9. The slow mobile LCP (5.7 s) points to the logo waiting for the loader, not to the images.
10. All of this is fixable on the homepage without losing the film, the look or the side menu.

## Scorecard

| Area | Now | Note |
|---|---|---|
| Visual quality | Strong | Editorial system, dark imagery |
| Service clarity | Weak | First service label needs 671 px of scroll, third needs 1,299 px on 390 |
| Message consistency | Weak | Third service is AI in 6 places, Sustainability in 3 |
| Journey order | Weak | Work split in 3, trust split in 2 |
| Mobile length | Weak | 16,296 px at 390×844 |
| Performance | Mixed | Mobile 77, desktop 96, CLS 0, TBT 80 ms |
| Accessibility, SEO score | Strong | 100 mobile, 96 desktop; SEO 100 |
| Motion engineering | Strong | Parity PASS, ratio 1.45 |

## Top 10 fixes

| # | Fix | IDs | Impact | Effort |
|---|---|---|---|---:|
| 1 | Name all three services in the first viewport, each linked | H-1 | Very high | Low |
| 2 | Owner decides the third service, then remove AI from 6 places plus contact, FAQ, About | H-2, S-2 | Very high | Low |
| 3 | Rebuild services as image-led panels with name as heading and a proof line | H-3 | Very high | Medium |
| 4 | Reorder to positioning → services → approach → work → trust → enquiry | H-5, H-6, H-8 | High | Medium |
| 5 | Add a footer Services column plus Work and About, keep the drawer | H-4, S-3 | High | Low |
| 6 | Link all project tiles and films to `/work/[slug]`, add a play mark | H-7, H-17 | High | Low |
| 7 | Show the logo under the loader, re-test mobile LCP | H-11 | High | Low |
| 8 | Cut mobile to 11,500 px or less, merge image blocks, remove duplicate closing | H-9, H-10, H-14 | High | Medium |
| 9 | One trust block with verified numbers, credential and founder | H-13, H-15, S-9 | Medium-High | Medium |
| 10 | Pass service context into `/contact`, plus title, meta and JSON-LD | S-1, H-19, H-20, H-21 | Medium-High | Low |

Also worth doing with the build: lighter hero encode for phones (H-12).

## What to keep

| Keep | Why | Source |
|---|---|---|
| Editorial system: Inter extralight, Geist Mono, hairlines, teal | The premium feel | `home-desktop-sheet.jpg` |
| Full-bleed hero film and its deferred-load contract | Strong opening, TBT 80 ms | `VideoHero.tsx` |
| "We design environments where brands come alive and people want to stay — then we make sure they get built exactly as imagined." | Best line, says design + delivery | `page.tsx:121` |
| Side-drawer nav at every width | Owner decision 2026-09-29 | `SiteHeader.tsx` |
| Teal "A" intro loader | Owner approved | `IntroLoader.tsx` |
| Dark imagery rule, no Delfino | Owner direction 2026-10-12 | `page.tsx:45-48` |
| Real built photography and the four films | Strongest proof | `page.tsx:62-83` |
| Client names and both testimonials, verbatim | Real trust | `page.tsx:88-96`, `testimonials.ts` |
| 5-step process with durations | Rare, concrete | `data/process.ts` |
| Curtain reveal, Lenis, follower cursor, mobile parity, reduced-motion handling | Clean, CLS 0 | `motion-parity/home.json` |
| Mobile action bar, off the hero | Owner rule, strong conversion aid | `MobileCta.tsx` |
| Service URLs and the three service pages | Not in scope. `/sustainability` and PM positioning are the best content on the site | `services.md` |

## Benchmark

Read 2026-10-31 from fetched page text, not a visual review. Figures are the sites' own claims.

| | Artilect | M Moser (`mmoser.com`), global | Afroditi (`afroditi.com`), London | LW (`lw.co`), Dubai |
|---|---|---|---|---|
| Fit | | Integrated design + delivery | F&B and hospitality interiors | GCC hospitality design |
| Hero says | "Spaces that elevate experience…" | "Design, engineering and delivery working as one to shape how people think, work and perform." (space restored) | "Category-defining hospitality design" | 25 years, hospitality since 1999 |
| Offer clear on first screen | Partly | Yes, in one line | Yes, sector | Yes |
| Services shown | Text cards | Nav link, plus hero line | Via work | Image tiles with "Know More" |
| Nav | Drawer | Visible | Visible, toggle on small screens | Visible |
| Project tiles link | No | Yes, with one-line description | Yes, name + location | No |
| Trust | 7 names, 2 quotes | Awards, clients, press, 45 years | Awards, famous names | Years, project counts, hotel clients |
| Enquiry | Repeated CTA, generic form | "Get in touch" header + footer | Emails by purpose | Form with subject by city office |

**Take-aways for Artilect**

| Pattern | From | Apply as |
|---|---|---|
| One hero line that states the integrated offer | M Moser | Hero subtitle: design, delivery, sustainability from one studio |
| Image tile per service with a clear label | LW | Service panels |
| Every project tile links, name and place visible | Afroditi | Linked work block |
| Separate enquiry routes | Afroditi, LW | Service field on the form |

No visible nav appears to be the outlier in this set, which is why the homepage must carry the service routing itself.

## Owner decisions needed

| # | Question | Options |
|---|---|---|
| 1 | Is AI a homepage service? | Remove / one small note / restore `/ai` |
| 2 | Project count wording | "100+" / "hundreds" / other |
| 3 | What does "15+ years" describe? | Studio / leadership |
| 4 | Is Los Angeles a confirmed location? | Yes / remove |
| 5 | Keep residential in the hero? | Keep / drop |
