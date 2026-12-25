# Viralfind audit summary: live v5, home (2026-12-01)

Full page audit: `home.md`. Numbers and scripts: `../measure/`.

## For the founder (10 lines)
1. The page already does the hard part on a phone: headline readable in 0.8 s, the button 324 px down, the working product from 489 px, load time 2.0 s.
2. It uses real Reels, real creator faces and real numbers; no invented reviews, logos or counts. It names no competitor, shows no tax figure and carries no "captured on" or "illustrative" labels (0, 0, 0).
3. You were right about the Get early access button: on every navy band the hover drops it to about 2.1 to 2.5:1 against the band, below the 3:1 line, so it sinks into the background.
4. On a phone the hover look stays on after a tap, on all 9 buttons, so it looks already pressed.
5. In the header the button is white at the top and blue once you scroll, and its hover changes by only 1.08:1, so it seems dead.
6. Two solid blue buttons share the phone screen on 14 of 28 stops, and a third asks for a course that is not built.
7. Against Rohit's six axes the page is at or above his draft on 3 (aesthetics, components, typography) and below on 3 (navigation bar, scroll, messaging).
8. The page is 14.3 phone screens long (his draft 12.2, guide 10); the founder, the only human proof, appears at screen 9.
9. Sign-up saves nothing yet, and 8 things on the page are not in the facts files.
10. Conversion score 15 / 20; four of six starred items are half met. All fixable inside the owner-approved page.

## Top 10 fixes (impact / effort)
1. Hover and pressed states at 3:1 or more on every ground, lightening on navy (the draft's pale closing hover is the model). C-1. High / Low.
2. Hover only on devices that hover; touch feedback by `:active`; no sticky look after the sheet closes. C-2. High / Low.
3. One solid action per screen: same-label buttons count once; the playbook ask becomes a text link. H-2. High / Low.
4. One look and a visible hover for the header button; decide the nav-bar conflict. H-1. High / Low.
5. Founder byline beside the first ask; founder block by screen 3. H-6. High / Medium.
6. All 7 app screens reachable on a phone without a sideways swipe; length at or under 11 screens. H-3. High / Medium.
7. Restore Rohit's outcome pairs, H2 at 6 words or fewer, definitions into the product window, cut 358 words. H-4. Medium / Medium.
8. Connect sign-up, add a consent line and a success state. H-7. High / Medium (owner input).
9. Put the yearly offer, FAQ answers and sign-up state into the facts files; confirm the founder's background with him. H-5. Medium / Low (owner input).
10. Calmer reveals that never hold back the headline or a button. H-3. Low / Low.

## What to keep
All sell-path numbers where the live page meets the limit (phone 390×844): headline and a button readable 0.8 s (limit 1.5 s); first action 324 px, 0.38 screens (inside 844); price ₹999 / $19 at 432 px (in screen 1); working product from 489 px, 0.58 screens (by screen 1); first proof about 0.6 screens (by 2); longest stretch with nothing to buy 2.5 screens, or 0 if the header's solid button counts (limit 3); pinned scroll 0 (limit 1); product pictures 0 late and 0 never; H1 4 words and subhead 1 sentence (limits 12 and 2); sign-up 1 field (limit 2); 2 plans (limit 4); 0 tap targets under 44 px at 390; no sideways overflow and no pop-up in 8 s; Lighthouse phone 99 / 100 / 100, LCP 2.0 s, CLS 0, TBT 10 ms.

Also keep: the headline "Go viral. Grow faster." with the category kicker; real Reel covers and creator faces (18 Reels, 14 creators); the seven working app screens; "Get early access" / "Register interest"; light pages with navy bands; the honest lines ("Billing not open, nothing charged", "Creative observations suggest hypotheses", "Integration preview", the FAQ "No" on guaranteeing virality); the friction line under the hero and closing buttons; the focus ring (3.9–7.7:1); 42 tracked events; the depth counts, card system and type scale that already meet Rohit's draft.

## Benchmark
Taken from the playbook's own table (`library/pm/categories/app-saas-landing.md` §10, read from each site's HTML on 2026-11-26, five days old, so not fetched again). The Indian site leads.
- **Zerodha (India):** H1, category subhead, one button, a product image; pricing in two numbers on Home; "Try Kite demo" with no sign-up; customer proof (1.8+ crore customers) under the hero. Viralfind lacks that proof under the hero; it has a working demo and the price in screen 1.
- **Cal.com (US):** H1 with a real booking widget; one-tap sign-up; "No credit card required" under the button. Viralfind lacks a card-objection line; it has real data in the product window from 489 px.
- **Plausible (EU):** H1, two actions, the dashboard; six named quotes linked to their posts; pricing on Home. Viralfind lacks named quotes and a compare page; it has plans on the same page with an honest "not open yet".
- Read-across: all three put proof or a no-card line next to the first ask; Viralfind has the working product there but the founder at screen 9 (fix H-6).

## The conversion baseline
- **Home 15 / 20.** ★ items failed: ★2 (0.5), ★5 (0.5), ★9 (0.5), ★19 (0.5). Met: ★1, ★11. Missing 2, partial 7, not applicable 4.
- Collection and Product: not applicable (one-page site).
- Three numbers a founder will feel:
  1. On a phone, Get early access sits 324 px down (0.38 of a screen) and the working product starts at 489 px (keep).
  2. Two solid blue buttons share the screen on 14 of 28 phone stops; the page is 14.3 screens long with the founder at screen 9.0.
  3. The button's hover is 2.07–2.5:1 against every navy band and sticks after a tap on all 9 buttons on a phone.
- Rohit floor: aesthetics PASS · navigation bar FAIL · scroll FAIL · messaging FAIL · components PASS · typography PASS.
- Corrections to the PM's numbers: the 2.47:1 hover is the best case (2.07–2.53 across the gradient bands); rest on navy is also at or under 3:1 (2.67 closing and 2.96 MCP at 390); the sticky hover affects all 9 buttons; the 1.08:1 header change is confirmed and also hits the Creator ghost button.
- Open decision for the PM: his solid header pill puts two solid buttons on screen 1 in his own draft, while v5's quiet header sits below his floor. `home.md` §9 has the options.
