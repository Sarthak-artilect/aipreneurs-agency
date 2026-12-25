// Responsive pass for the whole homepage (v6.4). Chrome channel, reduced motion off and on, 15 sizes.
// node clients/artilect/audit/responsive-v64.mjs [--tag before|after] [--sizes 360x780,1440x900] [--modes live,reduced] [--par 3] [--md]
// For each size and mode it steps through the whole scroll (0.6 screens per stop) and, at every stop plus the pinned moments
// (hero press, Interior Design drawing → render, PM site walk, Green Thread, every work plate), checks: horizontal overflow, text
// outside the screen or clipped by its container, colliding text, pinned text under the header pill or the bottom dock, empty
// bands (≥ 40 % of the screen of flat colour), frames that do not fill or images that did not load, tap targets under 44 px, body
// text under 14 px (Geist Mono labels may stay at 12), the hero logo + h1 + service rows, and that the film still autoplays.
// Writes audit/after-v6/responsive/<size>-<mode>.jpg (a sheet of every stop) and audit/responsive-v64-<tag>.json.
// --md merges the before and after JSON into audit/report/RESPONSIVE-v64.md.
import { chromium } from 'playwright';
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
const here = path.dirname(new URL(import.meta.url).pathname);
const arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i < 0 ? d : process.argv[i + 1]; };
const tag = arg('tag', 'after');
const URL_ = arg('url', 'http://127.0.0.1:4380/');
const SIZES = [
  ['phone', 360, 780, 'touch'], ['phone', 375, 667, 'touch'], ['phone', 390, 844, 'touch'], ['phone', 414, 896, 'touch'], ['phone', 430, 932, 'touch'],
  ['tablet', 768, 1024, 'touch'], ['tablet', 820, 1180, 'touch'], ['tablet', 1024, 768, 'touch'], ['tablet', 1024, 1366, 'touch'],
  ['desktop', 1280, 720, 'mouse'], ['desktop', 1366, 768, 'mouse'], ['desktop', 1440, 900, 'mouse'], ['desktop', 1536, 864, 'mouse'], ['desktop', 1920, 1080, 'mouse'], ['desktop', 2560, 1440, 'mouse'],
];
const want = arg('sizes', '').split(',').filter(Boolean);
const sizes = SIZES.filter(([, w, h]) => !want.length || want.includes(`${w}x${h}`));
const modes = arg('modes', 'live,reduced').split(',');
const par = +arg('par', 3);
const outDir = path.join(here, 'after-v6', 'responsive'); fs.mkdirSync(outDir, { recursive: true });
const jsonPath = (t) => path.join(here, `responsive-v64-${t}.json`);

/* ---------------------------------------------------------------- in-page analysis (one stop) */
const ANALYSE = () => {
  const W = innerWidth, H = innerHeight, F = [];
  const sel = (el) => `${el.tagName.toLowerCase()}${el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : ''}`;
  const key = (el) => `${sel(el)} “${(el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 26)}”`;
  const vis = (el) => { let n = el, op = 1; while (n && n.nodeType === 1) { const c = getComputedStyle(n); if (c.visibility === 'hidden' || c.display === 'none') return false; op *= +c.opacity; n = n.parentElement; } return op > 0.5; };
  const add = (type, k, detail) => F.push({ type, key: k, detail });
  if (document.documentElement.scrollWidth > W) add('overflow-x', 'page', `scrollWidth ${document.documentElement.scrollWidth} > ${W}`);
  const dock = document.querySelector('.dock'), pill = document.querySelector('.pill');
  const dockR = dock && !dock.classList.contains('is-hidden') && vis(dock) ? dock.getBoundingClientRect() : null;
  const pillR = pill && document.documentElement.classList.contains('logo-gone') ? { left: pill.offsetLeft, top: pill.offsetTop, right: pill.offsetLeft + pill.offsetWidth, bottom: pill.offsetTop + pill.offsetHeight } : null; // transforms ignored: the pill returns on any scroll up
  const hit = (a, b, m = 2) => b && Math.min(a.right, b.right) - Math.max(a.left, b.left) > m && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > m;
  const stuck = (el) => { for (let n = el; n && n.nodeType === 1; n = n.parentElement) { const cs = getComputedStyle(n); if (cs.position === 'sticky') { const t = parseFloat(cs.top); if (!isNaN(t) && Math.abs(n.getBoundingClientRect().top - t) < 2) return true; } } return false; };
  const leaves = [];
  document.querySelectorAll('body *').forEach((el) => {
    if (el.closest('.visually-hidden, script, style, svg, .drawer, .skip-link, [hidden]')) return;
    const own = [...el.childNodes].filter((n) => n.nodeType === 3 && n.textContent.trim());
    if (!own.length) return;
    const rg = document.createRange(), rs = [];
    own.forEach((n) => { rg.selectNodeContents(n); rs.push(...rg.getClientRects()); });
    if (el.closest('details:not([open])') && !el.closest('summary')) return; // a closed <details> body
    const rr = rs.filter((q) => q.width > 1 && q.height > 1 && q.bottom > 0 && q.top < H && q.right > 0 && q.left < W);
    if (!rr.length || !vis(el)) return;
    // painted: the topmost thing at the text is the text itself (a later plate or a card can cover it); the dock, pill and chip count as on top of it
    const q0 = rr[0], px = Math.min(W - 1, Math.max(1, q0.left + q0.width / 2)), py = Math.min(H - 1, Math.max(1, q0.top + q0.height / 2));
    const top = document.elementFromPoint(px, py);
    if (top && !(el.contains(top) || top.contains(el) || top.closest('.dock, .pill, .film__chip, .press__cue'))) return;
    leaves.push({ el, rs: rr });
  });
  const noClip = '.rail, .press__plate, .films__rail';
  const noColl = '.site-header, .svc__name, .eplate, .plate__no, .press__plate, .walk__pins, .press__cue, .film__chip';
  for (const { el, rs } of leaves) {
    const k = key(el), cs = getComputedStyle(el), fs = parseFloat(cs.fontSize), mono = /Geist Mono/.test(cs.fontFamily);
    // clipped by the screen or by an overflow-hidden ancestor
    if (!el.closest(noClip) && !el.closest('.site-header')) {
      const out = rs.find((q) => q.left < -1 || q.right > W + 1);
      if (out) add('text-off-screen', k, `x ${Math.round(out.left)}…${Math.round(out.right)} of ${W}`);
      for (let n = el.parentElement; n && n !== document.body; n = n.parentElement) {
        const o = getComputedStyle(n);
        if (/hidden|clip/.test(o.overflowX + o.overflowY) && !/svg/i.test(n.tagName)) {
          const nr = n.getBoundingClientRect();
          const cut = rs.find((q) => q.right > nr.right + 2 || q.left < nr.left - 2 || q.bottom > nr.bottom + 2 || q.top < nr.top - 2);
          // tight display leading (the plate figures: line-height .8) makes the text box taller than the glyphs; only the glyphs matter there
          const tight = parseFloat(cs.lineHeight) / fs < 0.95;
          if (cut && !tight && n.clientWidth > 0 && !n.matches('.press__stage, .press__film, .loop, .films, .work')) add('text-clipped', k, `by ${sel(n)}`);
          break;
        }
      }
    }
    // text under 14 px (Geist Mono labels may stay at 12)
    if (fs < 14 && !mono && !el.closest('.svc__name, .eplate')) add('small-text', k, `${fs}px`);
    // pinned text under the pill or the dock
    if (!el.closest('.site-header') && stuck(el)) {
      for (const q of rs) {
        if (hit(q, dockR, 2)) { add('pinned-under-dock', k, `text ${Math.round(q.top)}…${Math.round(q.bottom)} vs dock ${Math.round(dockR.top)}`); break; }
        if (hit(q, pillR, 2)) { add('pinned-under-pill', k, `text ${Math.round(q.top)} vs pill ${Math.round(pillR.bottom)}`); break; }
      }
    }
  }
  // colliding text
  const cl = leaves.filter((l) => !l.el.closest(noColl));
  const shrink = (q) => ({ left: q.left, right: q.right, top: q.top + q.height * 0.15, bottom: q.bottom - q.height * 0.15 });
  for (let i = 0; i < cl.length; i++) for (let j = i + 1; j < cl.length; j++) {
    const a = cl[i], b = cl[j];
    if (a.el === b.el || a.el.contains(b.el) || b.el.contains(a.el)) continue;
    outer: for (const qa of a.rs) for (const qb of b.rs) { if (hit(shrink(qa), shrink(qb), 3)) { add('text-collision', `${key(a.el)} × ${key(b.el)}`, 'overlapping boxes'); break outer; } }
  }
  // tap targets under 44 px
  document.querySelectorAll('a[href], button, summary, [role="button"], input, select, textarea').forEach((el) => {
    if (el.closest('.visually-hidden, .skip-link, .drawer, .site-header .drawer, [hidden]') || !vis(el)) return;
    const r = el.getBoundingClientRect();
    if (r.bottom < 0 || r.top > H || r.right < 0 || r.left > W || !r.width) return;
    if (r.height < 43.5 || r.width < 43.5) add('tap-target', key(el), `${Math.round(r.width)}×${Math.round(r.height)}`);
  });
  // images: loaded, and frames filled
  document.querySelectorAll('img').forEach((im) => {
    const r = im.getBoundingClientRect();
    if (r.bottom < -50 || r.top > H + 50 || r.right < 0 || r.left > W || !r.width || !vis(im)) return;
    if (!im.complete || !im.naturalWidth) add('img-not-loaded', im.getAttribute('src') || sel(im), 'not complete');
    const fr = im.closest('.svc__frame, .gt__frame, .plate__img, .frame__img, .founder__img');
    if (fr && !im.matches('.svc__drawing')) { const f = fr.getBoundingClientRect(); if (r.width < f.width - 2 || r.height < f.height - 2) add('frame-not-filled', sel(fr), `img ${Math.round(r.width)}×${Math.round(r.height)} in ${Math.round(f.width)}×${Math.round(f.height)}`); }
  });
  // pinned content that does not fit
  const gs = document.querySelector('.gt__stage');
  if (gs && stuck(gs)) {
    if (gs.scrollHeight > gs.clientHeight + 1) add('pinned-overflow', 'gt__stage', `${gs.scrollHeight} > ${gs.clientHeight}`);
    const fh = document.querySelector('.gt__frame').getBoundingClientRect().height;
    if (fh < 140) add('frame-too-small', 'gt__frame', `${Math.round(fh)}px high`);
  }
  document.querySelectorAll('.plate').forEach((p) => { if (stuck(p)) { const r = p.getBoundingClientRect(); const rin = p.firstElementChild.getBoundingClientRect(); if (r.height > H - 8 || rin.bottom > H + 1) add('pinned-overflow', 'plate', `plate ${Math.round(r.height)}px in a ${H}px screen (bottom ${Math.round(rin.bottom)})`); } });
  return F;
};

/* ---------------------------------------------------------------- one size, one mode */
async function run(browser, [group, w, h, input], mode) {
  const live = mode === 'live';
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: input === 'touch', hasTouch: input === 'touch', reducedMotion: live ? 'no-preference' : 'reduce' });
  await ctx.addInitScript(() => { try { sessionStorage.setItem('al-press-in', '1'); } catch {} });
  const page = await ctx.newPage();
  const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  const found = new Map(); // type|key → { type, key, detail, at, n }
  const record = (list, at) => { for (const f of list) { const k = `${f.type}|${f.key}`; const e = found.get(k); if (e) e.n++; else found.set(k, { ...f, at, n: 1 }); } };
  await page.goto(URL_ + '?probe=1', { waitUntil: 'load' });
  // the film autoplays
  await page.waitForTimeout(1300);
  const t1 = await page.evaluate(() => { const v = document.querySelector('.film__video'); return { t: v.currentTime, paused: v.paused }; });
  await page.waitForTimeout(2300);
  const t2 = await page.evaluate(() => { const v = document.querySelector('.film__video'); return { t: v.currentTime, paused: v.paused, rs: v.readyState }; });
  const film = { playing: !t2.paused && t2.t - t1.t > 1.2, dt: +(t2.t - t1.t).toFixed(2) };
  if (!film.playing) record([{ type: 'film-not-playing', key: 'hero film', detail: `Δt ${film.dt}s, paused ${t2.paused}, readyState ${t2.rs}` }], 0);
  // hero: logo, h1 and service rows side by side, nothing over the film
  await page.waitForTimeout(1300); // the one breath is over
  const hero = await page.evaluate(() => {
    const g = window.__press.layout(), r = (e) => e.getBoundingClientRect();
    const copy = document.querySelector('.press__copy'), cr = r(copy), items = [document.querySelector('.press__h1'), ...document.querySelectorAll('.plink')];
    const glyphs = [...document.querySelectorAll('.ltr-i')].map(r);
    const over = [];
    for (const it of items) { const q = r(it); for (const gl of glyphs) if (Math.min(q.right, gl.right) - Math.max(q.left, gl.left) > 2 && Math.min(q.bottom, gl.bottom) - Math.max(q.top, gl.top) > 2) { over.push(it.className || it.tagName); break; } }
    const filmTop = g.phone ? g.groundH : g.plateH;
    const chip = r(document.querySelector('.film__chip')), dock = r(document.querySelector('.dock'));
    return { phone: g.phone, over, copyBottom: Math.round(cr.bottom), filmTop: Math.round(filmTop), H: innerHeight, copyRight: Math.round(cr.right), W: innerWidth, strip: Math.round(innerHeight - filmTop), chipDock: Math.min(chip.right, dock.right) - Math.max(chip.left, dock.left) > 2 && Math.min(chip.bottom, dock.bottom) - Math.max(chip.top, dock.top) > 2 };
  });
  const hf = [];
  if (hero.over.length) hf.push({ type: 'hero-logo-collision', key: 'logo × ' + hero.over.join(', '), detail: 'text overlaps a logo glyph' });
  if (hero.copyBottom > hero.filmTop + 1) hf.push({ type: 'hero-copy-over-film', key: 'press__copy', detail: `copy bottom ${hero.copyBottom} > film top ${hero.filmTop}` });
  if (hero.strip < hero.H * 0.25) hf.push({ type: 'hero-film-strip-small', key: 'press__film', detail: `film strip ${hero.strip}px of ${hero.H}px` });
  if (hero.copyRight > hero.W + 1) hf.push({ type: 'text-off-screen', key: 'press__copy', detail: `right ${hero.copyRight} of ${hero.W}` });
  if (hero.chipDock) hf.push({ type: 'hero-chip-under-dock', key: 'film__chip', detail: 'chip overlaps the dock' });
  record(hf, 0);
  const stops = []; // screenshots of the regular stops
  const docH = await page.evaluate(() => document.documentElement.scrollHeight);
  const analyse = async (at, shot = false) => {
    const f = await page.evaluate(ANALYSE);
    record(f, at);
    if (shot) {
      const buf = await page.screenshot({ type: 'jpeg', quality: 55 });
      stops.push({ at, buf });
      return buf;
    }
  };
  // voids: the longest run of flat rows between the pill band and the dock band
  const voids = async (buf, at) => {
    const { data, info } = await sharp(buf).resize({ width: 96, fit: 'fill' }).greyscale().raw().toBuffer({ resolveWithObject: true });
    const hh = Math.round(info.height), rowsTop = Math.round(70 / h * hh), rowsBot = Math.round(96 / h * hh);
    let run0 = 0, best = 0;
    for (let y = rowsTop; y < hh - rowsBot; y++) {
      let mn = 255, mx = 0; for (let x = 0; x < info.width; x++) { const v = data[y * info.width + x]; if (v < mn) mn = v; if (v > mx) mx = v; }
      if (mx - mn < 7) { run0++; best = Math.max(best, run0); } else run0 = 0;
    }
    const px = Math.round(best / hh * h);
    if (px > h * 0.4) record([{ type: 'empty-band', key: `y ${at}`, detail: `${px}px (${Math.round(px / h * 100)} % of the screen) of flat colour` }], at);
  };
  const to = async (y, wait) => { await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), y); await page.waitForTimeout(wait); };
  // regular stops
  const step = Math.round(h * 0.6), wait = live ? 450 : 260; let contactDone = false;
  for (let y = 0; y < docH - h + step; y += step) {
    const yy = Math.min(y, docH - h);
    await to(yy, wait);
    // the enquiry presses its letters up (and its button in) once when it reaches 60 % of the screen: let it finish before judging voids
    if (live && !contactDone && await page.evaluate(() => { const r = document.querySelector('#contact').getBoundingClientRect(); return r.top < innerHeight * 0.55; })) { await page.waitForTimeout(2300); contactDone = true; }
    const buf = await analyse(yy, true);
    await voids(buf, yy);
    if (yy >= docH - h) break;
  }
  const docH2 = await page.evaluate(() => document.documentElement.scrollHeight);
  // pinned moments
  const center = (selector, f = 0.5) => page.evaluate(([s, f]) => { const e = document.querySelector(s), r = e.getBoundingClientRect(); window.scrollTo({ top: scrollY + r.top + r.height / 2 - innerHeight * f, behavior: 'instant' }); }, [selector, f]);
  if (live) {
    const T = await page.evaluate(() => window.__press.T);
    for (const p of [0.3, 0.55, 0.8]) { await page.evaluate((p) => window.__press.seek(p), p); await page.waitForTimeout(250); await analyse(`hero p${p}`); }
    await page.evaluate(() => window.__press.release());
  }
  // Interior Design drawing → render
  await to(0, 200);
  await center('#interior-design .svc__media', 0.4); await page.waitForTimeout(live ? 1100 : 300); // the drawing is resolved by the time the frame is centred at 40 %
  const id = await page.evaluate(() => { const f = document.querySelector('#interior-design .svc__frame').getBoundingClientRect(), W = innerWidth; return { l: f.left, r: f.right, w: f.width, W, h: f.height, ln: window.__line ? window.__line.state() : null }; });
  const idf = [];
  if (id.l < -1 || id.r > id.W + 1) idf.push({ type: 'frame-off-screen', key: 'interior-design frame', detail: `x ${Math.round(id.l)}…${Math.round(id.r)} of ${id.W}` });
  if (live && id.ln && !id.ln.hidden) idf.push({ type: 'drawing-not-resolved', key: 'interior-design', detail: `centred frame still shows the drawing (p ${id.ln.p?.toFixed?.(2)})` });
  if (live) for (const p of [0, 0.7]) { await page.evaluate((p) => window.__line.seek(p), p); await page.waitForTimeout(200); const r = await page.evaluate(() => { const f = document.querySelector('#interior-design .svc__frame').getBoundingClientRect(); return [f.left, f.right, innerWidth]; }); if (r[0] < -1 || r[1] > r[2] + 1) idf.push({ type: 'frame-off-screen', key: `interior-design frame p${p}`, detail: `x ${Math.round(r[0])}…${Math.round(r[1])} of ${r[2]}` }); await analyse(`drawing p${p}`); }
  if (live) await page.evaluate(() => window.__line.release());
  record(idf, 'drawing');
  // PM site walk: labels inside the frame, no label overlaps, pins counted
  if (live) {
    await center('#design-pm .svc__frame', 0.45); await page.waitForTimeout(500);
    for (const p of [0.3, 0.56, 0.72]) {
      await page.evaluate((p) => window.__walk.seek(p), p); await page.waitForTimeout(220);
      const r = await page.evaluate(() => {
        const fr = document.querySelector('#design-pm .svc__frame').getBoundingClientRect();
        const pins = [...document.querySelectorAll('#design-pm .walk__pin')].filter((x) => getComputedStyle(x).display !== 'none' && getComputedStyle(x).visibility === 'visible');
        const labs = pins.map((x) => ({ r: x.querySelector('.walk__label').getBoundingClientRect(), t: x.querySelector('.walk__label').textContent, o: +getComputedStyle(x.querySelector('.walk__label')).opacity })).filter((x) => x.r.width && x.o > 0.5);
        const dots = pins.map((x) => x.querySelector('.walk__dot').getBoundingClientRect());
        const bad = [];
        labs.forEach((a, i) => {
          if (a.r.left < fr.left - 1 || a.r.right > fr.right + 1 || a.r.top < fr.top - 1 || a.r.bottom > fr.bottom + 1) bad.push(['outside', a.t]);
          labs.forEach((b, j) => { if (j > i && Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left) > 1 && Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top) > 1) bad.push(['overlap', a.t + ' × ' + b.t]); });
          dots.forEach((d) => { if (Math.min(a.r.right, d.right) - Math.max(a.r.left, d.left) > 3 && Math.min(a.r.bottom, d.bottom) - Math.max(a.r.top, d.top) > 3 && d.width) { const own = dots.indexOf(d) === i; if (!own) bad.push(['label over a pin', a.t]); } });
        });
        return { pins: pins.length, bad };
      });
      for (const [t, d] of r.bad) record([{ type: `walk-label-${t.replace(/ /g, '-')}`, key: d, detail: `at progress ${p}` }], `walk p${p}`);
      if (p === 0.56 && r.pins < 3) record([{ type: 'walk-pins-missing', key: 'design-pm', detail: `${r.pins} pins at p .56` }], 'walk');
      await analyse(`walk p${p}`);
    }
    await page.evaluate(() => window.__walk.release());
  } else {
    await center('#design-pm .svc__frame', 0.45); await page.waitForTimeout(300); await analyse('walk still');
  }
  // Green Thread: content inside the screen, clear of the dock, all frames swap
  if (live) {
    await center('.gt', 0.5);
    const run1 = await page.evaluate(() => { const g = document.querySelector('.gt'); return { top: g.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(document.querySelector('.gt__stage')).top) || 0), len: g.offsetHeight - document.querySelector('.gt__stage').offsetHeight, H: innerHeight }; });
    const idxs = [];
    for (const p of [0.02, 0.12, 0.22, 0.32, 0.42, 0.52, 0.62, 0.72, 0.82, 0.97]) {
      await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), run1.top + run1.len * p + 2); await page.waitForTimeout(700);
      idxs.push(await page.evaluate(() => window.__thread.state().idx));
      const gt = await page.evaluate(() => {
        const dock = document.querySelector('.dock').getBoundingClientRect(), st = document.querySelector('.gt__stage').getBoundingClientRect();
        const bottoms = [...document.querySelectorAll('.gt__list .gt__item, .gt__now')].filter((e) => getComputedStyle(e).display !== 'none').map((e) => e.getBoundingClientRect().bottom);
        const cap = document.querySelector('.gt__cap').getBoundingClientRect(), capT = document.querySelector('.gt__cap-t').getBoundingClientRect(), cnt = document.querySelector('.gt__count').getBoundingClientRect();
        return { list: Math.round(Math.max(...bottoms)), dock: Math.round(dock.top), stTop: Math.round(st.top), capHit: capT.right > cnt.left - 3 && capT.top < cnt.bottom && cnt.top < capT.bottom, frame: Math.round(document.querySelector('.gt__frame').getBoundingClientRect().height) };
      });
      if (gt.list > gt.dock - 4) record([{ type: 'pinned-under-dock', key: 'gt list', detail: `list bottom ${gt.list} vs dock ${gt.dock} (${gt.frame}px frame)` }], `thread p${p}`);
      if (gt.capHit) record([{ type: 'text-collision', key: 'gt caption × counter', detail: 'caption reaches the counter' }], `thread p${p}`);
      await analyse(`thread p${p}`);
    }
    const n = new Set(idxs).size; if (n < 7) record([{ type: 'thread-frames', key: 'green thread', detail: `${n} of 7 frames seen: ${idxs.join(',')}` }], 'thread');
    const run2 = (run1.len / run1.H); if (run2 > 1.5) record([{ type: 'thread-runway', key: 'green thread', detail: `${run2.toFixed(2)} screens pinned` }], 'thread');
  } else { await center('.gt', 0.5); await page.waitForTimeout(300); await analyse('thread still'); }
  // work stack: every plate stuck
  const plates = await page.evaluate(() => [...document.querySelectorAll('.plate')].map((p) => ({ top: p.getBoundingClientRect().top + scrollY, stick: parseFloat(getComputedStyle(p).top) })));
  for (let i = 0; i < plates.length; i++) {
    const y = live ? plates[i].top - (plates[i].stick || 0) + 3 : plates[i].top - 80;
    await to(Math.max(0, y), live ? 700 : 300); await analyse(`plate ${i + 1}`);
  }
  // reset and a last look at the footer
  await to(await page.evaluate(() => document.documentElement.scrollHeight), 500); await analyse('footer');
  const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  if (errs.length) record(errs.map((e) => ({ type: 'page-error', key: e.slice(0, 60), detail: e })), 0);
  await ctx.close();
  // the sheet of every stop
  const tw = group === 'phone' ? 150 : group === 'tablet' ? 170 : 240;
  const th = Math.round(tw * h / w), cols = Math.min(12, stops.length), rows = Math.ceil(stops.length / cols);
  const tiles = await Promise.all(stops.map(async (s) => sharp(s.buf).resize({ width: tw, height: th, fit: 'fill' }).toBuffer()));
  const lab = (t) => Buffer.from(`<svg width="${tw}" height="14"><rect width="100%" height="100%" fill="#fff"/><text x="2" y="11" font-size="10" font-family="Helvetica, Arial" fill="#333">${t}</text></svg>`);
  const comp = []; tiles.forEach((t, i) => { const x = (i % cols) * (tw + 6), y = Math.floor(i / cols) * (th + 20); comp.push({ input: t, left: x, top: y + 14 }, { input: lab(`y ${stops[i].at}`), left: x, top: y }); });
  await sharp({ create: { width: cols * (tw + 6), height: rows * (th + 20), channels: 3, background: '#ffffff' } }).composite(comp).jpeg({ quality: 78 }).toFile(path.join(outDir, `${w}x${h}-${live ? 'live' : 'reduced'}.jpg`));
  return { size: `${w}×${h}`, group, mode, docH: docH2, stops: stops.length, overflowEnd: over, film, hero: { strip: hero.strip, copyBottom: hero.copyBottom, filmTop: hero.filmTop }, findings: [...found.values()] };
}

/* ---------------------------------------------------------------- main */
if (process.argv.includes('--md')) {
  const load = (t) => (fs.existsSync(jsonPath(t)) ? JSON.parse(fs.readFileSync(jsonPath(t), 'utf8')) : []);
  const before = load('before'), after = load('after');
  const idx = (arr) => new Map(arr.map((r) => [`${r.size}|${r.mode}`, r]));
  const B = idx(before), A = idx(after);
  const keys = [...new Set([...B.keys(), ...A.keys()])];
  const counts = (r) => (r ? r.findings.length : '–');
  let md = `# Responsive pass v6.4\n\nGenerated by \`audit/responsive-v64.mjs\`. ${keys.length} size × motion runs; sheets in \`audit/after-v6/responsive/\`.\n\n## Per size (findings before → after)\n\n| Size | Group | Live: before → after | Reduced: before → after |\n|---|---|---|---|\n`;
  for (const [g, w, h] of SIZES) {
    const s = `${w}×${h}`; md += `| ${s} | ${g} | ${counts(B.get(`${s}|live`))} → ${counts(A.get(`${s}|live`))} | ${counts(B.get(`${s}|reduced`))} → ${counts(A.get(`${s}|reduced`))} |\n`;
  }
  const typeOf = (arr) => { const m = new Map(); arr.forEach((r) => r.findings.forEach((f) => { const k = f.type; const e = m.get(k) || { before: new Set(), sizes: new Set(), ex: f }; e.sizes.add(r.size); m.set(k, e); })); return m; };
  const tb = typeOf(before), ta = typeOf(after);
  md += `\n## By finding type (sizes affected, before → after)\n\n| Type | Before | After | Example |\n|---|---|---|---|\n`;
  for (const t of new Set([...tb.keys(), ...ta.keys()])) md += `| ${t} | ${tb.get(t) ? tb.get(t).sizes.size : 0} sizes | ${ta.get(t) ? ta.get(t).sizes.size : 0} sizes | ${(tb.get(t) || ta.get(t)).ex.key.replace(/\|/g, '/')} — ${(tb.get(t) || ta.get(t)).ex.detail.replace(/\|/g, '/')} |\n`;
  const rem = after.flatMap((r) => r.findings.map((f) => `- ${r.size} ${r.mode}: **${f.type}** ${f.key} (${f.detail}) at ${f.at}`));
  md += `\n## Still reported after the fixes\n\n${rem.length ? rem.join('\n') : 'Nothing.'}\n`;
  fs.mkdirSync(path.join(here, 'report'), { recursive: true });
  const f = path.join(here, 'report', 'RESPONSIVE-v64.md');
  const prev = fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '';
  const manual = prev.includes('<!-- manual -->') ? prev.slice(prev.indexOf('<!-- manual -->')) : '';
  fs.writeFileSync(f, md + '\n' + manual);
  console.log('→', path.relative(process.cwd(), f));
  process.exit(0);
}

const browser = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch());
const jobs = sizes.flatMap((s) => modes.map((m) => [s, m]));
const results = []; let next = 0;
const worker = async () => { while (next < jobs.length) { const [s, m] = jobs[next++]; const t0 = Date.now(); try { const r = await run(browser, s, m); results.push(r); console.log(`${r.findings.length ? '✗' : '✓'} ${r.size} ${m}: ${r.findings.length} findings, ${r.stops} stops, film ${r.film.playing ? 'plays' : 'NOT playing'} (${((Date.now() - t0) / 1000).toFixed(0)}s)`); } catch (e) { console.log(`! ${s[1]}x${s[2]} ${m}: ${e.message.split('\n')[0]}`); results.push({ size: `${s[1]}×${s[2]}`, group: s[0], mode: m, findings: [{ type: 'script-error', key: e.message.split('\n')[0], detail: '', at: 0, n: 1 }] }); } } };
await Promise.all(Array.from({ length: par }, worker));
await browser.close();
const existing = fs.existsSync(jsonPath(tag)) && want.length ? JSON.parse(fs.readFileSync(jsonPath(tag), 'utf8')).filter((r) => !results.some((n) => n.size === r.size && n.mode === r.mode)) : [];
const all = [...existing, ...results].sort((a, b) => SIZES.findIndex(([, w, h]) => `${w}×${h}` === a.size) - SIZES.findIndex(([, w, h]) => `${w}×${h}` === b.size));
fs.writeFileSync(jsonPath(tag), JSON.stringify(all, null, 1));
const bad = results.filter((r) => r.findings.length);
console.log(`\n${results.length} runs, ${bad.length} with findings`);
for (const r of bad) { console.log(`\n${r.size} ${r.mode}`); for (const f of r.findings) console.log(`  ${f.type}: ${f.key} — ${f.detail} (at ${f.at}${f.n > 1 ? `, ×${f.n}` : ''})`); }
process.exit(bad.length ? 1 : 0);
