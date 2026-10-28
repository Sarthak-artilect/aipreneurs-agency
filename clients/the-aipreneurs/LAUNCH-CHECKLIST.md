# The AiPreneurs — Launch checklist

> Created by `new-client.js` on 2026-10-28. Tick every row before the `noindex` tag comes off. The owner runs the go-live rows; the builder prepares everything above them.

## Content and facts
- [ ] Every `[needs client input]` placeholder resolved or the section removed
- [ ] Fact-check `pass` on every page in the last loop round
- [ ] Policies, prices, contact details match `source/` (re-confirmed with the owner on launch day)
- [ ] Legal pages present: privacy, terms, refund or cancellation, company details in the footer

## Conversion
- [ ] CRO checklist ≥ 16/20, no ★ failed, on every page
- [ ] Forms tested end to end on the live endpoint: submission arrives, success state shows, reply time matches BRIEF C3
- [ ] WhatsApp and phone links tested on a real phone
- [ ] Primary CTA visible above the fold at 390 px on every page

## Technical
- [ ] Lighthouse on the live URL, mobile + desktop, saved to `audit/lighthouse/live-*.json`
- [ ] No horizontal overflow at 390 px; reduced-motion fallback checked
- [ ] 404 page, favicon, OG image and title/description per page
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
