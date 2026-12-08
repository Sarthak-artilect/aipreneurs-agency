# bnbme

| | |
|---|---|
| Group | Cold outreach |
| Website | https://bnbmehomes.com |
| What they sell | "Book serviced holiday homes in Dubai, Riyadh and London direct with bnbme. Hotel-standard cleaning, a real person on WhatsApp at any hour, and no platform fee." (home page meta description, from the crawl) |
| Status | Final site not approved by Rohit: "fancy, but does not sell" (owner, 2026-12-08). Next: 1-on-1 rework, sell-first. |
| Preview | https://bnbme-revamp-preview.vercel.app |
| Code | `../../../bnbme-revamp/` · repo `Sarthak-artilect/bnbme-revamp` · last commit 2026-11-30 · 0 uncommitted |
| Deck | none built |
| Brand docs | `../../../bnbme-revamp/clients/bnbme/`: CLOUD-BRIEF.md |

## Site structure (preview build)
Page type: store/site · 3 page(s)

| Page | Route |
|---|---|
| home | `/` |
| collection | `/stays/dubai/` |
| product | `/properties/1-bedroom-apartment-palm-jumeirah-dubai-c6fbb/` |

## Last handoff: `bnbme-revamp/HANDOFF.md` (verbatim)
> Last updated: 2026-11-30 18:50 IST · Handed off by the session lead (owner-review pass)
- 1. **Sarthak's review** of the three pages (links above). If it is on or after **1 Dec**: refresh prices first — `node engine/crawl/index.js https://bnbmehomes.com/ --slug bnbme --out <scratch>/source --no-images`, copy `products.json`, `co
- 2. Record his verdicts; fix what he asks (builder tier available from 1 Dec 17:30; the lead can do small fixes with the saved scripts).
- 3. Stage 7 pitch pack, locally (`revamp-pitch-writer`, then `revamp-pitch-critic` against `library/pitch/RUBRIC.md`); implementation notes for Next.js on Vercel, not Shopify.
- 4. `/revamp-outreach bnbme` (deck, audit page, video script, email; nothing sent).

## 1-on-1 plan (fill in during this brand's session)
- Who buys, and what makes them buy:
- Why the current preview does not sell:
- What the site must change (ranked):
- Rohit's verdict:
- Decision log:
