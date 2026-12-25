# Presence gap: Rohit Khatri's web presence today (the "before")

**rohitkhatri.ai does not resolve** (checked 2026-11-05, `source/missing.md`). Rohit has no personal site. Online, he shows up only as a mentor on The AiPreneurs School (TAPS) site, crawled into `source/web/theaipreneurs-school/` (33 pages).

Evidence roots: `WEB` = `source/web/theaipreneurs-school/`, `BRAND` = `source/brand/`, plus `source/FACTS.md`, `source/missing.md`, `source/BRIEF.md`.

---

## 1. Where Rohit appears today

| Touchpoint | What a visitor sees about Rohit | Evidence |
|---|---|---|
| rohitkhatri.ai | Nothing. The domain doesn't resolve. | `source/missing.md` |
| TAPS home | One mentor tile out of four: "Rohit Khatri, Senior PM, Microsoft" | `WEB/content/home.md` |
| TAPS About | A bio paragraph: Senior PM at Microsoft · TEDx speaker · UNESCO awardee · three-time founder, plus "Visit LinkedIn →" | `WEB/content/pages__about.md` |
| TAPS Facts | "Rohit Khatri teaches every live session of AI Foundations" | `WEB/content/pages__facts.md` |
| TAPS Newsletter | "Curated by Rohit Khatri · Senior PM, Microsoft" | `WEB/content/pages__newsletter.md` |
| TAPS course pages | Mentor block on AI Foundations, D2C Brand, AI-OS (`Person` schema on these and About) | `WEB/pages.json` structured_data |
| TAPS Contact | School support email only (support@theaipreneurs.com). No route to Rohit. | `WEB/content/pages__contact.md` |
| The Dharma Code | thedharmacode.in did not resolve | `source/missing.md` #5 |
| Instagram / YouTube / GitHub | No links to them from any crawled page (only LinkedIn, from About) | `WEB/content/*.md` |

## 2. What a visitor cannot learn or do today

| # | Visitor need | Possible today? | Gap | Sev |
|---|---|---|---|---|
| 1 | "Who is Rohit, in one screen?" | Partly. Only inside the school's About page. | No page owned by Rohit and no story beyond the four credentials | Critical |
| 2 | See **all four worlds** together (School · Agency · Content · Dharma Code) | No | Only the School is visible. The Agency and Dharma Code have no public page. | Critical |
| 3 | Get the **free resources** (Claude Code setup, AI video editing, coding templates) | No | No GitHub or resource links anywhere | High |
| 4 | Follow his **content** (Instagram, YouTube, thecaptain.ai) | No | No social links to his channels | High |
| 5 | **Contact Rohit** for collabs, speaking, Agency work | No | Only the school's support inbox | High |
| 6 | Verify **proof**: TEDx talk, UNESCO award, past ventures | No | Claimed but never linked or named | High |
| 7 | Understand **his journey** (beginning → builder → AI turning point) | No | No timeline exists anywhere public | Medium |
| 8 | Sign up for the newsletter **from Rohit** | Indirectly (TAPS / findmeai.io) | Not branded as his | Medium |
| 9 | Search "Rohit Khatri" and land on an owned page | No | No owned domain, and `Person` schema only on school pages | High |
| 10 | Meet the person behind the work (values, life off-screen) | No | `missing.md` #12 | Medium |

## 3. Facts we can use now vs facts we are waiting on

| Status | Count | Examples | Source |
|---|---|---|---|
| ✅ Verified, publishable | 9 | Senior PM Microsoft · TEDx · UNESCO · three-time founder · uses the AI tools he teaches daily · teaches every AI Foundations session · TAPS ₹1,999, 14-day refund · anti-hype principles · appearance from photos | `FACTS.md` |
| 📄 Internal doc, needs Rohit's OK | 7 | Xbox team · Instagram 75,630 (Apr 2026) · FindmeAI 2,499 subs · ViralFind.ai · AiPreneurs LABS LLP · 5 brand collabs (names only, no logos) · thecaptain.ai | `FACTS.md`, `BRAND/brand-identity.md` |
| ❓ Conflicts | 3 | "three-time founder" vs "2 startups, 1 exit" · Upscalio role · **newsletter size** (see G-4) | `FACTS.md`, `BRAND/channel-brief.md` |
| Missing | 13 | Timeline, TEDx/UNESCO details, Agency details, Dharma Code, GitHub links, YouTube URL, contact route, personal details, domain | `source/missing.md` |

## 4. Issues

| ID | Sev | Issue | Evidence | Fix |
|---|---|---|---|---|
| G-1 | **Critical** | There is no owned home. The domain is dead, so every search, bio link and talk intro leads nowhere or to a school page. | `source/missing.md` #13 | Launch rohitkhatri.ai as a static hub. Make the domain and hosting the first owner task. |
| G-2 | **Critical** | Three of the four worlds are invisible: no public Agency page, no Dharma Code site, no link to the content channels. | `BRIEF.md` worlds list vs `WEB/navigation.json` | Build a "Worlds today" section of 4 equal doors, each with a one-line promise and one action. Use placeholders until URLs are confirmed. |
| G-3 | High | Proof is claimed but never shown. TEDx and UNESCO are named with no talk title, link, award name or year. | `FACTS.md` rows 2–3, `missing.md` #3 | Proof moments with a link out, shown only once Rohit supplies details. Until then, text only. |
| G-4 | High | **Conflicting audience numbers.** The TAPS newsletter page says "Join 45,000+ readers · Voted #1 AI blog 2025". The brand doc says FindmeAI has **2,499** subscribers (Apr 2026). Neither is in FACTS as ✅. | `WEB/content/pages__newsletter.md`, `BRAND/brand-identity.md` | Show **no** subscriber or follower numbers until Rohit confirms current figures and the source of "#1". This matches TAPS's own "no fake claims" principle. |
| G-5 | High | Credential conflict: "three-time founder" (live) vs "2 startups, 1 exit, ex-Head of Product" (channel brief). | `FACTS.md` ❓ row | Use only the ✅ line until Rohit settles it (`missing.md` #2). |
| G-6 | High | There is no way to reach Rohit personally. | `WEB/content/pages__contact.md` | Intent-based contact (see SUMMARY req. 6). Waiting on `missing.md` #10. |
| G-7 | High | Free resources, the brief's "Open Workshop", have nowhere to live and no confirmed links. | `BRIEF.md`, `missing.md` #6 | Open Workshop shelf: card = title + one line + "View on GitHub", shown only once links are confirmed. |
| G-8 | Medium | Rohit's story lives only in an internal doc (origin: the Xbox PM who couldn't find credible Indian AI guidance). | `BRAND/brand-identity.md` §2 | Turn it into the "AI Turning Point" chapter once Rohit approves (📄). |
| G-9 | Medium | Search identity: `Person` schema exists only inside TAPS pages, with no `sameAs` hub. | `WEB/pages.json` | `Person` JSON-LD on rohitkhatri.ai with `sameAs` to every confirmed profile. TAPS links back to it. |
| G-10 | Low | The school credits Rohit as "Senior PM, Microsoft" and the brand doc says Microsoft **Xbox**. This is minor but needs to be consistent. | `WEB/content/home.md`, `BRAND/brand-identity.md` | Use "Microsoft" until Rohit confirms "Xbox" can be published. |

## 5. Gap at a glance

```
TODAY                                   NEEDED
rohitkhatri.ai ── (dead)                rohitkhatri.ai (hub, his world)
                                          ├─ Who: Think. Build. Learn. Share.
theaipreneurs.school                      ├─ 4 Worlds: School · Agency · Content · Dharma Code
  └─ mentor tile + About bio  ──────────► ├─ Open Workshop (free resources)
       └─ LinkedIn (only link out)        ├─ Proof (TEDx, UNESCO, ventures)
                                          ├─ Story chapters (character-led)
Agency ── (no page)                       └─ Contact by intent + newsletter
Dharma Code ── (did not resolve)
Instagram / YouTube / GitHub ── (not linked)
```
