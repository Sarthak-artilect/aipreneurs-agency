```gpt-context-meta
{
 "schema": "chatgpt-context/1",
 "kind": "context",
 "id": "ctx-20261208T091432Z-a78ce5",
 "project_id": "aipreneurs-agency",
 "title": "Aipreneurs Agency",
 "workspace": "AI-Workspace",
 "scope": "01_Projects/the-aipreneurs-site",
 "type": "workstream",
 "confidentiality": "internal",
 "redaction_profile": "internal",
 "generated": "2026-12-08T14:44:32+05:30",
 "handoff_snapshot": "snap-20261208T091426Z-026949",
 "handoff_meta_state": "consistent",
 "fingerprints": {
  "files": {
   "HANDOFF.md": {
    "sha256": "f85eb08419a30751",
    "bytes": 8385
   },
   "CLAUDE.md": {
    "sha256": "acfb6859e71773d6",
    "bytes": 2623
   },
   "README.md": {
    "sha256": "af30a24438966038",
    "bytes": 768
   },
   "AGENCY.md": {
    "sha256": "2e2e320f18a11545",
    "bytes": 2969
   },
   "brands/BRANDS.md": {
    "sha256": "a7aaa4634dd056be",
    "bytes": 3473
   },
   "brands/artilect/BRAND.md": {
    "sha256": "3ae82cfd012c0d67",
    "bytes": 1555
   },
   "brands/bnbme/BRAND.md": {
    "sha256": "d44d407e2bb124ea",
    "bytes": 1928
   },
   "brands/borngood/BRAND.md": {
    "sha256": "5be1016a9e7c9366",
    "bytes": 1367
   },
   "brands/exclusivelane/BRAND.md": {
    "sha256": "2ba80ecb08947d09",
    "bytes": 2030
   },
   "brands/kritika-khurana-jewels/BRAND.md": {
    "sha256": "aeba05f0209dfeef",
    "bytes": 2316
   },
   "brands/midnightangelsbypc/BRAND.md": {
    "sha256": "7da4d24fafd372b2",
    "bytes": 1600
   },
   "brands/mishmashnaturals/BRAND.md": {
    "sha256": "a71679e1026585e6",
    "bytes": 2631
   },
   "brands/onlywhatsneeded/BRAND.md": {
    "sha256": "fc5d06ae1de33fff",
    "bytes": 3065
   },
   "brands/pique/BRAND.md": {
    "sha256": "cbea584218acf603",
    "bytes": 1765
   },
   "brands/pureflow/BRAND.md": {
    "sha256": "623f03dfc042a318",
    "bytes": 1355
   },
   "brands/recode/BRAND.md": {
    "sha256": "03301fe4e553bc47",
    "bytes": 1885
   },
   "brands/rohitkhatri/BRAND.md": {
    "sha256": "6f224cd90824fca6",
    "bytes": 1140
   },
   "brands/sarkar/BRAND.md": {
    "sha256": "d13d355e80163413",
    "bytes": 2305
   },
   "brands/sarthak-dhama/BRAND.md": {
    "sha256": "be22cb41722217e1",
    "bytes": 982
   },
   "brands/sarthak-work/BRAND.md": {
    "sha256": "95d63ac219b19d2e",
    "bytes": 1252
   },
   "brands/silwer/BRAND.md": {
    "sha256": "ccbd70eba8035032",
    "bytes": 1842
   },
   "brands/underneat/BRAND.md": {
    "sha256": "b7f505ae2a18fcd0",
    "bytes": 1762
   },
   "brands/viralfind/BRAND.md": {
    "sha256": "8eabfcb1d4dea2aa",
    "bytes": 3068
   },
   "research/competitors-2026-10-31.md": {
    "sha256": "21b6830390fb49ff",
    "bytes": 2361
   }
  },
  "git_head": "bc2218e",
  "handoff_sha256": "f85eb08419a30751"
 },
 "based_on_context": null,
 "topic": null,
 "word_target": 1500,
 "tool": "gpt-bridge 3b.1",
 "published": "2026-12-08T14:45:54+05:30",
 "words": 1487,
 "redactions": {
  "phones": 2
 },
 "approved_by_flag": true,
 "export_policy": "ask"
}
```

# Project context: Aipreneurs Agency (`aipreneurs-agency`)
_Generated 2026-12-08T14:44:32+05:30 · id `ctx-20261208T091432Z-a78ce5` · based on handoff snapshot `snap-20261208T091426Z-026949` · this file is a sanitized export, not the project's authoritative state_

## 1. Project objective and success criteria
- **Aipreneurs Agency** (brand on its website: "The AiPreneurs") sells AI and growth services to D2C brands: store/website builds, performance marketing, workflow automation, WhatsApp/email/chatbot/AI-call agents, AI content, apps, video ads. India first; open to UAE/US/UK. Front door: a free 30-minute call that ends with an action plan. Pricing on request. Team: Rohit Khatri (Senior PM at Microsoft, Xbox) and Sarthak (team from a ₹200 Cr+ D2C brand).
- This folder is the agency's hub: every brand we have worked on, their decks, the agency's own site, and the ChatGPT ↔ Claude loop.
- Success, in the owner's words: make the agency successful. Working criteria (assumption): Rohit approves a brand's final site as one that *sells*; prospects reply and book the free call; brands become paying clients.

## 2. Current verified state
`brands/` maps 18 brands (13 outreach, 5 direct) + 7 decks; `AGENCY.md` written; GPT Bridge export `ask`. No brand's final site is approved by Rohit.

## 3. Relevant architecture
- **Hub:** `AGENCY.md` (the game) · `brands/BRANDS.md` + `brands/<slug>/BRAND.md` (card: website, what they sell, preview, code repo, site pages, 1-on-1 plan) and `deck/` · `clients/the-aipreneurs/` (agency site) · `gpt/` (this loop).
- **How work was won so far:** pick a D2C brand → `/revamp` (Revamp Engine: crawl their live site → redesigned preview on Vercel → pitch deck) → cold email. One recipe for every brand.
- **Development Engine** (agency site): brief → conversion plan → direction + copy (owner gate) → build loop with three reviewers: design critic (/40), conversion review (/20), fact-check. Facts only from source files; nothing invented.

**Brand roster** (status for all: final site not approved by Rohit, "fancy, but does not sell"; "—" = not found in the brand files)

| # | Brand | Website | What they sell (their home page) | Preview | Deck |
|---|---|---|---|---|---|
| 1 | Kritika Khurana Jewels | kritikakhuranajewels.in | Jewellery | kk-revamp-preview.vercel.app | 3 (latest v5, 29 Nov) |
| 2 | Sarkar | sarkar.store | Luxury perfumes, men & women (SARKAR by Bhuvan Bam) | sarkar-revamp-preview.vercel.app | v1 draft, not for sending |
| 3 | Only What's Needed | onlywhatsneeded.in | Clean, transparent food by Food Pharmer; buyers vote on what gets made | onlywhatsneeded-revamp-preview.vercel.app | 3 (latest v2, 7 Dec) |
| 4 | Silwer | silwer.in | Footwear for men 40+ | — | — |
| 5 | Born Good | borngood.in | Plant-based eco home-cleaning products | — | — |
| 6 | ExclusiveLane | exclusivelane.com | Indian handicrafts: wood, terracotta, ceramic | exclusivelane-revamp-preview.vercel.app | — |
| 7 | MidNight Angels by PC | midnightangelsbypc.com | Lounge and travel wear | midnightangelsbypc-preview.vercel.app | — |
| 8 | Mishmash Naturals | mishmashnaturals.com | Ayurvedic, toxin-free kids' makeup and care (Shark Tank India S5) | — | — |
| 9 | PureFlow | pureflowtape.com | Sleep and recovery: nasal strips, mouth tape (Shark Tank India S5) | — | — |
| 10 | Recode Studios | shop.recodestudios.com | Beauty, skincare, cosmetics | — | — |
| 11 | Underneat | underneat.in | Lingerie, shapewear | — | — |
| 12 | bnbme | bnbmehomes.com | Holiday homes run by hoteliers: Dubai, Riyadh, London | bnbme-revamp-preview.vercel.app | — |
| 13 | Viralfind *(direct)* | — | Content-intelligence SaaS for short-form creators | viralfind-v2.vercel.app | — |
| 14 | Pique *(direct)* | usepique.io | Instagram comment-to-DM SaaS, unlaunched | — | — |
| 15 | Rohit Khatri *(direct)* | rohitkhatri.ai | Rohit's personal site | rohitkhatri-concepts.vercel.app | — |
| 16 | Sarthak Dhama *(direct)* | — | Sarthak's portfolio and services | — | — |
| 17 | Sarthak.Work *(direct)* | — | Status dashboard | sarthak-work.vercel.app | — |

Rows 1–12 were cold outreach; 13–17 were built directly. One more outreach brand is withheld from this export (it is linked to a client-confidential project).

## 4. Significant decisions and rationale
- Brands are **mapped, not moved** (owner pick A): ~150 uncommitted changes sit across 11 brand repos and every brand runs its tools through the Revamp Engine folder; moving them would break running work.
- "Blick" in the owner's note = **Pique** (owner). Direct, not cold email: Viralfind, Pique, Rohit's site, Sarthak's sites. Everything else was cold outreach.
- ChatGPT context carries **actual brand names, websites and context** (owner). Contact details stay masked.
- The site's visitor-facing brand stays "The AiPreneurs" (owner, earlier this session).

## 5. Current blockers
none
- Which brand goes first 1-on-1, and the order after it.
- Artilect Designs: cold outreach or own/partner? (filed under outreach by the owner's rule)
- What the agency's own site becomes (built concept dropped [phone]; a green Revamp version waits for a verdict).

## 6. Previously attempted approaches
- **One recipe for every brand** (Revamp Engine, `/revamp` only): 18 previews built; Rohit's verdict is that they look fancy but do not sell. None is approved as final.
- **Many parallel Claude sessions** on that engine: high token cost, scattered context. Replaced by one hub and one brand at a time.
- **Agency's own site, concept "Three Lanes"** (Development Engine, Oct 2026): reached critic 34/40, conversion 20/20, Lighthouse 95–100, then a "futuristic" round 2; the owner dropped it on 31 Oct. High reviewer scores did not mean the owner liked it.
- **Decks:** three brands have them (audit-style first, then "your pages, rebuilt for mobile").

## 7. Upcoming priorities
1. Paste `gpt/CHATGPT_CONTEXT.md` into ChatGPT, save its brief in `gpt/` 2. `/gpt import <file>` 3. Pick the first 1-on-1 brand

## 8. Pending owner decisions
first brand for 1-on-1 · Artilect Designs group (outreach vs own) · what the agency's own site becomes

## 9. Questions requiring independent review
1. What makes a revamp *sell* for a D2C brand in each roster category, and what should differ by category?
2. A "does it sell" checklist that Rohit and the team can both apply before a site goes to him.
3. Which brand should go first 1-on-1, and why? Rank the 12 outreach brands by likely win.
4. What should cold outreach carry: a full redesigned site, one page, a short video, or a deck? What gets a founder to reply?
5. Is a free redesign the right hook for this agency, or should the hook be a smaller, measurable win (for example one automated workflow)?
6. What should the agency's own website say and show now, with zero client case studies yet?

## 10. Conflicting or stale information
- The "Agency site history" sections of `HANDOFF.md` date from 28 Oct; the built concept they describe was dropped on 31 Oct.
- Brand cards were built on 8 Dec from each brand's folder. Several brand repos have uncommitted work, so a card may lag its folder.
- Previews show prices and review counts from the day of the crawl; some may be out of date.
- The Revamp Engine's own notes are not in this export (its export is not approved yet).

## 11. Export limitations
- raw transcripts, memory, settings and credentials (never exported)
- every file outside the export allowlist: clients/**/source/**, clients/**/intake/**, brands/**/deck/**, **/email.md, **/outreach/**, **/*-revamp/**
- redaction profile `internal`: emails, phone numbers, home paths, IPs and URL tokens are masked

## 12. Safe source references
- `HANDOFF.md` — sha256 f85eb08419a30751, 8385 bytes
- `CLAUDE.md` — sha256 acfb6859e71773d6, 2623 bytes
- `README.md` — sha256 af30a24438966038, 768 bytes
- `AGENCY.md` — sha256 2e2e320f18a11545, 2969 bytes
- `brands/BRANDS.md` — sha256 a7aaa4634dd056be, 3473 bytes
- `brands/artilect/BRAND.md` — sha256 3ae82cfd012c0d67, 1555 bytes
- `brands/bnbme/BRAND.md` — sha256 d44d407e2bb124ea, 1928 bytes
- `brands/borngood/BRAND.md` — sha256 5be1016a9e7c9366, 1367 bytes
- `brands/exclusivelane/BRAND.md` — sha256 2ba80ecb08947d09, 2030 bytes
- `brands/kritika-khurana-jewels/BRAND.md` — sha256 aeba05f0209dfeef, 2316 bytes
- `brands/midnightangelsbypc/BRAND.md` — sha256 7da4d24fafd372b2, 1600 bytes
- `brands/mishmashnaturals/BRAND.md` — sha256 a71679e1026585e6, 2631 bytes
- `brands/onlywhatsneeded/BRAND.md` — sha256 fc5d06ae1de33fff, 3065 bytes
- `brands/pique/BRAND.md` — sha256 cbea584218acf603, 1765 bytes
- `brands/pureflow/BRAND.md` — sha256 623f03dfc042a318, 1355 bytes
- `brands/recode/BRAND.md` — sha256 03301fe4e553bc47, 1885 bytes
- `brands/rohitkhatri/BRAND.md` — sha256 6f224cd90824fca6, 1140 bytes
- `brands/sarkar/BRAND.md` — sha256 d13d355e80163413, 2305 bytes
- `brands/sarthak-dhama/BRAND.md` — sha256 be22cb41722217e1, 982 bytes
- `brands/sarthak-work/BRAND.md` — sha256 95d63ac219b19d2e, 1252 bytes
- `brands/silwer/BRAND.md` — sha256 ccbd70eba8035032, 1842 bytes
- `brands/underneat/BRAND.md` — sha256 b7f505ae2a18fcd0, 1762 bytes
- `brands/viralfind/BRAND.md` — sha256 8eabfcb1d4dea2aa, 3068 bytes
- `research/competitors-[phone].md` — sha256 21b6830390fb49ff, 2361 bytes
- git HEAD `bc2218e`

## 13. How to answer
Return a `GPT_BRIEF.md` with schema `gpt-brief/1` whose meta block references `context_id: ctx-20261208T091432Z-a78ce5` and `project_id: aipreneurs-agency`, with the sections: Discussion summary, Recommendations, Owner-approved decisions, Implementation tasks, Acceptance criteria, Assumptions, Risks and open questions. Number recommendations; state the evidence or mark 'assumption'. Proposals only: no commands to execute, no file contents to paste blindly. The owner approves before anything is implemented.
