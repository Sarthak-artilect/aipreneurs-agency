# Owner review: Rohit on v4 (2026-12-01)

> Source: Sarthak relayed Rohit's verdict. Rohit rejected v4 (viralfind-preview.vercel.app). Asked what the problems were, he named six: aesthetics, navigation bar, scroll, messaging, components, typography. His fallback is his own draft `viralfind_landing_page_v13_5_1.html` (Downloads, 30 Nov 17:49), which he is ready to go live with.

## Measured gap, v13.5.1 (his base) against v4 (ours)

| Axis | v13.5.1 does | v4 does | Fix for the next version |
|---|---|---|---|
| Aesthetics | Radial blue glow + concentric arcs behind the hero; product in a navy gradient frame with a 1 px `#304579` border and a 65 px shadow; bands alternate white / pale `#f3f6fc` / navy; navy "manifest" band with a dot grid and a glowing star; closing is a navy gradient with arcs | Flat white, hairlines, one navy window, no glow, no gradient, no arcs | Depth: glow, gradient frames, alternating bands, arcs on navy; cards in pale panels |
| Navigation bar | Floating rounded card inside the page width: 5 links (How it works, Product, Integrations, Learn, Pricing), blue pill CTA, shadow once scrolled past 24 px; phone: logo + blue CTA + boxed menu button | Edge-to-edge white bar, hairline, 3 links, ghost CTA, 64 px; phone: logo + ghost CTA + hamburger | Floating pill header, 5 links, solid CTA, scrolled state |
| Scroll | One vertical flow, nothing scrolls inside anything; no reveal animation at all; smooth anchor scrolling; 10.1 desktop screens / 12.2 phone | Phone hero is a 590 px frame whose screen scrolls inside the page (nested scroll); features and steps are swipe rails; a sticky phone bar; staggered reveals | No nested scrolling on phones, no swipe rails for primary content, calmer reveals, bar only where the plan needs it |
| Messaging | Outcome pairs, five words or fewer: "Don't follow the feed. Stand out in it." / "Better ideas. Stronger videos." / "Never start from a blank page." / "Find your creative advantage." / "Your next viral video starts here." | Mechanism lines: "Views show reach. Outliers show the idea worked." / "Better content starts with better research." / "A few things to know."; definitions and notes under most headings | Outcome headlines in his register; the mechanism lives inside the product shots, not in prose |
| Components | Layered: pale panel → white card (`border 1px #dfe5f0`, 14 px radius, soft shadow) → chips; numbered step circles; "Flagship plan" badge; hairline FAQ with "+"; CTA band card; MCP card with ChatGPT / Claude pills joined by an "MCP" connector | Thin-bordered white boxes on white; fewer layers; ghost buttons where his are solid; placeholders in the footer | Adopt his card system (panel / card / chip), solid pill CTAs, step circles, connector graphic |
| Typography | H1 `clamp(52px, 7.5vw, 108px)`, weight 730, tracking −.055em; H2 to 60 px at −.055em; lead 20 px; UI weights 550 / 650; eyebrow 12 px | H1 `clamp(44px, 6.4vw, 84px)`, weight 800, tracking −.035em; H2 to 52 px; eyebrow 14 px | Larger display sizes, tighter tracking (−.05em), lighter display weight (700 to 730), 12 px eyebrows |

Facts: v13.5.1 shows fictional samples ("Fictional sample", "Alex Morgan", "8.4×", "Illustrative") and two captured creators (@rourke, @kallaway); v4 shows 18 real Reels from 14 creators with the seven-screen demo. The next version keeps v4's data inside v13.5.1's look.

## Plan agreed in principle (Sarthak, 2026-12-01)
Two versions: (1) Rohit's v13.5.1 goes live as the first version, his call; (2) a full `/revamp` (crawl → audit → PM plan → art director with the futuristic references → build loop), not a PM-only pass, built from the corrected version. Open: whether the correction (the six fixes on v4's data) is built first or folded into the `/revamp` run.
