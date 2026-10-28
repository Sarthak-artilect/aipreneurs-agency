# The AiPreneurs — Launch checklist

> Created by `new-client.js` on 2026-10-28. Tick every row before the `noindex` tag comes off. The owner runs the go-live rows; the builder prepares everything above them.

## Content and facts
- [ ] Every `[needs client input]` placeholder resolved or the section removed
- [x] Fact-check `pass` on every page in the last loop round (home r1, 2026-10-28)
- [ ] Policies, prices, contact details match `source/` (re-confirmed with the owner on launch day)
- [ ] Legal pages present: privacy, terms, refund or cancellation, company details in the footer

## Owner confirmations (promises in the copy)
- [ ] C19 "You still leave with a plan, even if the answer is 'not yet'." + FAQ "If AI isn't the answer yet, the plan says so." (if declined: "You leave with an action plan of what to fix or automate first.")
- [ ] C20 "A person approves what matters."
- [ ] C21 "Will this replace my team? No."
- [ ] C34 privacy line "We use your details only to reply about your call." (must stay true once pixels run)
- [ ] C35 the prefilled WhatsApp texts A, B, C
- [ ] C37 / C38 the named checks on the hero lanes and the chapters

## Technical prep done on the preview
- [x] Lighthouse on the preview build, mobile + desktop: `audit/lighthouse/preview-home-*.json`, `SUMMARY.md` (mobile 95 / desktop 100)
- [ ] Every section prerendered into `index.html` (today: hero + Three Lanes only)

## Conversion
- [x] CRO checklist ≥ 16/20, no ★ failed, on every page (home r1: 20/20)
- [ ] Forms tested end to end on the live endpoint: submission arrives, success state shows, reply time matches BRIEF C3 (n/a today: no form, WhatsApp replaces it; applies once the calendar or a form ships)
- [ ] WhatsApp and phone links tested on a real phone
- [x] Primary CTA visible above the fold at 390 px on every page (preview; recheck on live)

## Technical
- [ ] Lighthouse on the live URL, mobile + desktop, saved to `audit/lighthouse/live-*.json`
- [x] No horizontal overflow at 390 px; reduced-motion fallback checked (snap.js 2026-10-28: overflow false at desktop / mobile / mobile-reduced; `audit/after/`)
- [ ] 404 page, favicon, OG image and title/description per page (title, description, OG text and SVG favicon done; 404 page and OG image G7 still to make)
- [ ] `sitemap.xml` and `robots.txt` in place; redirects from the old site's URLs if one existed (`import/pages.csv`)

## Measurement
- [ ] GA4 (or the chosen tool) receives every event in `MEASUREMENT.md` §2 from the live site
- [ ] Search Console verified; sitemap submitted
- [ ] Consent pattern in place per the platform; tracking inert before consent

## Go-live (owner)
- [ ] Domain pointed; HTTPS active
- [ ] `<meta name="robots" content="noindex,nofollow">` removed from every page
- [ ] Final `v<N>` tag pushed; staging link retired or password-protected
- [ ] First-week review booked (MEASUREMENT §4)
