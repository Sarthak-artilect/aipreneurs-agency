# Pique: audit summary (Stage 3)

> No Pique site exists. The "before" is **manychat.com's home page**, the category page Pique must beat. Detail and evidence: `home.md`. No Lighthouse and no phone capture exist (crawler and WebFetch got 403; not bypassed).

## Founder summary

1. ManyChat's page is confident and fun, but its hero is a stock photo; the product barely appears.
2. Its clearest line ("turn comments into conversations that sell") is buried in section 4.
3. It runs ~15,800 px and 10 sections, with the same "Get started" button repeated.
4. A cookie banner hides a third of the first screen.
5. Its trust comes from huge user counts and partner badges. Pique has none and must not fake them.
6. Pique's edge: one channel, one mechanism, one action. Show the comment→DM moment in the hero.
7. Your one-pager already has the right story: Problem, Solution, 3 steps, features, who it's for.
8. Trust for a pre-launch page = real UI (sample numbers labelled), plan shape, honest FAQ, founding-creator waitlist.
9. Missing before launch: prices, waitlist offer, FAQ answers, logo file (see "Brief gaps").
10. Target: a page about half ManyChat's length that a creator gets in 5 seconds on a phone.

## Top 10 fixes (what Pique's page must do better)

| # | ID | Sev | Fix | Impact | Effort |
|---|---|---|---|---|---|
| 1 | H-1 | Critical | Hero shows the product: comment arrives → DM + link fires → Campaign Snapshot counts (labelled "Sample") | High | M |
| 2 | H-2 | Critical | Mechanism in one line above the fold, then Engage → Capture → Convert synced to the demo | High | S |
| 3 | H-4 | High | One action everywhere: "Join the waitlist" (nav, hero, final, sticky on phone) | High | S |
| 4 | H-5 | High | Trust without fake proof: real UI, sample labels, plan shape, safety FAQ, founding creators | High | S |
| 5 | H-3 | High | ≤ 8 sections, ~6–7 screens at 1440 | High | S |
| 6 | H-6 | High | No cookie banner over the hero (no non-essential cookies pre-launch) | Med | S |
| 7 | H-9 | Medium | Problem → Solution contrast right after the hero | Med | S |
| 8 | H-10 | Medium | Phone-first: demo plays in view, swipe rails, no pinned horizontal < 768 px, motion parity | High | M |
| 9 | H-11 | Medium | Plans block: Freemium / Creator / Team & agency, prices `[needs client input]` | Med | S |
| 10 | H-12 + H-7 | Medium | One accent (lime on near-black); mono only for short labels, readable sans body | Med | S |

## What to keep (patterns from ManyChat worth reusing, never its copy or claims)

| Pattern | Where seen | Pique version |
|---|---|---|
| Phone mock showing the real comment→DM moment | `manychat-features.jpg` | Hero demo in the brief's phone + Campaign Snapshot |
| Before/after contrast cards | `manychat-before-after.jpg` | Brief's 4 pains vs the Solution |
| Concrete, funny pain lines | `manychat-before-after.jpg` | Same energy, Pique's own words from `brand.json`.problem |
| 3-step onboarding | reference §8 | Brief's Engage / Capture / Convert |
| FAQ that answers the "will I get banned" fear | reference §9 | Same question, answer `[needs client input]` |
| Big confident display type, one colour "chapter" moment | `manychat-hero.jpg`, `manychat-features.jpg` | Lime glow sweep as the single chapter moment |
| Use-case templates | reference §7 | Brief's 4 audiences, one example flow each (illustrative) |

Also keep from the brief itself: the near-black + lime glow theme, the glass cards, the "Campaign Snapshot" phone, and the tagline "creator conversations that convert."

## Benchmark (claims below are each site's own, self-reported, read 2026-11-10; none apply to Pique)

| Site | Hero | Shows product in hero? | Pricing on home | Trust used | Lesson for Pique |
|---|---|---|---|---|---|
| manychat.com (global) | "Social smarter, not harder." | No (photo) | No | "1M+ creators", testimonial marquee | Keep the phone demo and before/after; drop the photo hero and repeats |
| inro.social (global) | "Instagram means business" + Get started for free / Get a demo | Not confirmed (unlabelled carousel) | No, "Free plan available" | Meta Tech Provider, brand logos, stats, safety + compliance section | A dedicated safety section works; Pique can do it honestly without badges |
| superprofile.bio (Indian) | "The complete creator toolkit to Grow and Monetize" | No | ₹99 mentioned in FAQ only | Meta Verified Tech Provider, press, 500k+ creators | INR pricing is the India hook; Pique should show ₹ once prices exist |
| linkdm.com (origin not stated) | "Reply to Instagram Comments with a DM, Instantly!" | Not confirmed | Yes, USD, free tier stated | Meta partner claim, user + DM counts, testimonials | Literal mechanism headline + visible free tier = instant clarity |

Takeaway: none of the four shows the comment→DM moment in the hero. That is Pique's opening.

## Pique brief gaps (what the one-pager lacks for a sales page)

| Gap | Why the page needs it | Placeholder until supplied |
|---|---|---|
| Prices, free-tier limits, ₹/$ | "India-friendly pricing" is a claim with no number | Plan names only, `[needs client input: prices]` |
| Waitlist offer and launch date | Why join now? (founding price, early access, date) | "Coming soon" + waitlist form (posts nowhere in preview) |
| Proof (users, beta testers, results) | Nothing exists | No proof section; founding-creators line |
| FAQ answers: Meta API / account safety, IG account types, setup time, data privacy, cancel | Top objections for this category | Questions shown, answers `[needs client input]` |
| Meta partner / platform status | Competitors lead with it; Pique cannot claim it | Do not mention |
| Channels beyond Instagram | Competitors list 4+ | Instagram only |
| Proof for "faster setup than complex flow builders" | Comparative claim needs a basis (e.g. steps or minutes) | Keep wording, no numbers |
| Lead export / integrations (email, CRM, Sheets) | Lead-capture buyers ask where leads go | `[needs client input]` |
| Logo vector, real product screenshots | Only the brief image exists | SVG rebuild for client to confirm; HTML UI mocks |
| Founder / company, legal pages, contact | Trust for an unknown SaaS | `[needs client input]` |
