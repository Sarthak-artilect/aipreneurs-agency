// DESIGN-DIRECTION §2. Every section reads these names; tokens no rule reads stay in §2 and out of the page.
export const TOKENS = `:root{color-scheme:light dark;
--bg:#EEEFEA;--ink:#0D1013;--ink-2:#474C52;--rule:#7C8187;--line:#C9CBC6;--haze:#E3E5DF;--now:#3A5BFF;--late:#C8310A;--focus:#3A5BFF;
--display:"B612M",var(--mono);
--body:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;
--mono:ui-monospace,"SF Mono",Menlo,Consolas,monospace;
--ease-state:cubic-bezier(.25,.46,.45,.94);--t-fast:120ms;--gutter:16px}
@media (min-width:900px){:root{--gutter:24px}}
@media (prefers-color-scheme:dark){:root{--bg:#0B0D10;--ink:#ECEEEA;--ink-2:#A9AEB3;--rule:#7A8087;--line:#262A2F;--haze:#15181C;--now:#4F6BFF;--late:#D9481F;--focus:#7C93FF}}`;

export const BASE = `*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;scroll-behavior:smooth;scroll-padding-top:16px}
body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.45 var(--body);font-variant-numeric:tabular-nums}
a{color:inherit}ul,ol,dl,dd,p,h1,h2,h3,h4{margin:0;padding:0}ul,ol{list-style:none}
.page{max-width:1440px;margin:0 auto;padding:0 var(--gutter)}
[hidden]{display:none!important}
summary{list-style:none}summary::-webkit-details-marker{display:none}
.note-fold summary,.cn>summary{display:flex;align-items:center;gap:8px;min-height:44px;cursor:pointer;font:12px/1.3 var(--mono)}
.note-fold summary::after,.cn>summary::after{content:"+"}.note-fold[open] summary::after,.cn[open]>summary::after{content:"-"}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.syms{position:absolute;width:0;height:0;overflow:hidden}
:focus-visible{outline:2px solid var(--focus);outline-offset:2px}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}`;
