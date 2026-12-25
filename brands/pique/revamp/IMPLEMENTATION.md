# Pique: taking the preview live

> Stage 7 · 2026-11-16 · Pique is a static SaaS landing page, not a Shopify store, so this replaces the engine's `SHOPIFY-IMPLEMENTATION.md`.
> Source: `preview/` (Vite + vanilla JS + GSAP, whole page prerendered, self-hosted fonts). Build: `npm run build -- pique` → `clients/pique/preview/dist/` (≈140 KiB at load).

## 1. Before launch: Pique must answer (11)
Each shows on the page as a visible `[needs client input]` gap. The list is in `PITCH.md`. In code they live in:
| Gap | File |
|---|---|
| Prices, founding offer, launch date, setup time, where leads go, Instagram-only | `preview/src/lib/brand.js` (`OPEN_QUESTIONS`, plan and FAQ data), `sections/faq/section.js` |
| Safety answers (3) | `sections/safety/section.js`, FAQ Q4 |
| Consent line | `sections/waitlist/section.js`, `sections/join-sheet/section.js` |
| Contact, company, privacy, terms | `sections/footer/section.js` |
| Logo | `lib/logo.js` (SVG rebuild of the brief's leaf; swap for the real file) |

When every gap is filled, delete the "Open questions for Pique" footer block and the "Concept preview" notes.

## 2. Waitlist: connect a real list
Today both forms (`#11` and the sheet) call `preventDefault()` and store nothing.
1. Pique picks the tool: their email platform's API or embedded form endpoint, or a small serverless function that writes to their database. `[needs client input: tool]`
2. In `sections/waitlist/section.js` and `sections/join-sheet/section.js`, replace the preview success with a `fetch` to that endpoint. Show success only on a 2xx response; on failure keep the email in the field and show an error line.
3. Restore `name="email"` on the prerendered `#11` input (removed in the preview so a no-JS submit carries nothing) and give the form a real `action` for no-JS visitors.
4. Add the consent line and a privacy link next to both buttons before the first real signup.
5. Founding-creator card: keep it only if Pique confirms the offer (question 2).

## 3. Analytics
Every action pushes to `window.dataLayer` (`lib/track.js`). Map these in GTM / GA4 (full table in `design/v3/PAGE-PLAN.md` §4):
| Goal | Events |
|---|---|
| **Conversion** | `waitlist_submit` (#11), `waitlist_submit_sheet` (sheet), fired once a visit; `waitlist_change_email` is not a new signup |
| Intent | `cta_waitlist_nav` · `_hero` · `_sticky` · `_why` · `_plans` (which button opened the sheet) |
| Demo use (visitor input only) | `demo_keyword` {kw, source: chip / typed / recipe}, `recipe_try`, `demo_link_tap`, `demo_nomatch` |
| Not a visitor action | `demo_autoplay` (exclude from engagement metrics) |
| Content | `tab_step`, `tab_audience`, `toggle_byhand`, `faq_toggle`, `link_safety`, `demo_pause` / `tab_step_pause` with `data-track-state` |
The email address is never pushed to the dataLayer; keep it that way.

## 4. Hosting and domain
- Any static host works (Vercel, Netlify, Cloudflare Pages). Publish `dist/`.
- Point `usepique.io` at it; HTTPS on.
- **Remove `<meta name="robots" content="noindex,nofollow">`** from `preview/index.html` only at launch. Add a sitemap and an Open Graph image.
- Cookie banner: none is needed while there are no non-essential cookies. If Pique adds ad pixels, the banner must not cover the first screen (the rivals' biggest phone mistake).

## 5. Content swaps
- The four creators (Ananya, Vikram, Tobi, Meera) are AI portraits labelled "Sample · AI portrait". Keep them labelled, or replace them with real creators who have given written consent.
- Sample numbers (1,248 / 1,103 / 312 / 189) come from Pique's own brief mock and stay labelled Sample until there are real, sourced results.
- Optional: headline options and plainer labels for "Freemium entry" / "Comments Triggered" (see `PITCH.md`).

## 6. Launch QA (on the live URL)
- `node engine/tools/motion-parity.js --out <dir> home=<live URL>` must PASS (phone motion = laptop).
- Lighthouse mobile ≥ 85, LCP ≤ 2.5 s (preview: 99, 1.8 s).
- 390 × 844 and 375 × 667: CTA and "Freemium entry" in the first screen, no sideways scroll, every tap target ≥ 44 px.
- Submit a real email from a phone: one `waitlist_submit`, the address arrives in Pique's list, success shows only after.
- Reduced motion: every section shows its end state.
