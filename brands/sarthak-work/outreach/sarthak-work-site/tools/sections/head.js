// noindex and no-referrer are the access model: the link is the key. No og:image, since an image file would fail the
// expected-files check, and no external <link>, so the document is the only request. rel=expect fetches nothing: it holds
// first paint until the end-of-body script has swapped absolute dates for relative words, so that swap never shows or
// shifts. Browsers without it ignore the line and paint the true absolute date first.
import { esc } from './shared.js';
import { FAVICON } from './symbols.js';
import { HEAD_SCRIPT } from './script.js';

export const renderHead = (site, viewer, css) => `<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow,noarchive"><meta name="referrer" content="no-referrer">
<meta name="theme-color" content="#EEEFEA" media="(prefers-color-scheme:light)"><meta name="theme-color" content="#0B0D10" media="(prefers-color-scheme:dark)">
<title>${esc(site.name)} · ${esc(viewer.name)}</title><link rel="icon" href="${FAVICON}">
<link rel="expect" href="#page-end" blocking="render"><script>${HEAD_SCRIPT}</script><style>${css}</style></head>`;
