// Story Time: the silent animated short behind the coffee mug. No player chrome: the film opens out of the mug,
// plays on its own, holds its last frame and returns you to the room. Esc, or the small Leave button, leaves early.
// Lazy: nothing is built or fetched until open() is first called. Media and the written story come from data.js.
import { el, html, reduce } from './lib.js';
import { story } from './data.js';

const SPK = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="currentColor"><path d="M4 9v6h4l5 4V5L8 9H4zm11.5 3a3.5 3.5 0 0 0-2-3.2v6.4a3.5 3.5 0 0 0 2-3.2zm-2-7.5v2.1a5.5 5.5 0 0 1 0 10.8v2.1a7.5 7.5 0 0 0 0-15z"/></svg>';
const X = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="currentColor"><path d="M18.3 5.7 12 12l6.3 6.3-1.4 1.4L12 13.4l-6.3 6.3-1.4-1.4L10.6 12 4.3 5.7l1.4-1.4L12 10.6l6.3-6.3z"/></svg>';

/**
 * buildStory({ onClose, onMedia }) → { open(origin), close(), isOpen() }
 * origin = { x, y } in screen px: the mug, where the picture irises out from.
 * onMedia(true) while the film rolls, onMedia(false) when it stops (the room pauses its jazz on true).
 */
export function buildStory({ onClose, onMedia } = {}) {
  let root = null, video = null, exit = null, alt = null, opened = false, last = null, holdT = 0, hideT = 0;
  let bed = null, sound = null, fadeT = 0, soundOn = true; // the background music under the film (round 7) and its one button
  try { soundOn = sessionStorage.getItem('sd-story-sound') !== 'off'; } catch {}
  let subs = null, cues = [], cueI = -1, subsLoaded = false; // narrative subtitles (WebVTT), drawn by us: no native track UI
  const media = (on) => { try { onMedia?.(on); } catch {} };

  function loadCSS() {
    if ([...document.styleSheets].some((sh) => /story(\.|-)/.test(sh.href || ''))) return;
    if (import.meta.env) { import('./story.css').catch(() => {}); return; }
    const l = el('link'); l.rel = 'stylesheet'; l.href = new URL('./story.css', import.meta.url).href; document.head.append(l);
  }
  function build() {
    loadCSS();
    root = el('section', 'story' + (reduce ? ' still' : ''));
    root.id = 'story'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', 'Story Time, a silent short film'); root.hidden = true;

    video = el('video'); video.muted = true; video.defaultMuted = true; video.playsInline = true; video.preload = 'none'; video.poster = story.poster;
    video.setAttribute('playsinline', ''); video.setAttribute('muted', ''); video.disablePictureInPicture = true; video.disableRemotePlayback = true;
    video.setAttribute('aria-label', 'Story Time, a silent animated film about Sarthak Dhama');
    const s1 = el('source'); s1.src = story.src; s1.type = 'video/mp4'; s1.media = '(min-width: 900px)';
    const s2 = el('source'); s2.src = story.src720; s2.type = 'video/mp4';
    video.append(s1, s2);
    s2.addEventListener('error', () => root.classList.add('failed')); // with <source> children the failure lands on the last source
    video.addEventListener('playing', () => { root.classList.add('rolling'); root.classList.remove('blocked', 'paused'); media(true); });
    video.addEventListener('pause', () => { if (!video.ended) { root.classList.add('paused'); media(false); } });
    video.addEventListener('ended', () => { root.classList.add('held'); media(false); clearTimeout(holdT); holdT = setTimeout(() => close(), 1700); });
    video.addEventListener('error', () => { root.classList.add('failed'); });
    // A click on the picture rests it or lets it go on. No buttons for that; it is the one gesture a film needs.
    video.addEventListener('click', () => { if (video.ended) return; if (video.paused) video.play().catch(() => {}); else video.pause(); });

    const tap = el('button', 'tap', 'Tap to begin'); tap.type = 'button'; tap.onclick = () => video.play().catch(() => {}); // only if autoplay was refused
    // Background music under the film (round 7): an audio element that follows the video's clock. Off with one button; the choice is kept for the session.
    if (story.bed) {
      bed = el('audio'); bed.preload = 'none'; bed.src = story.bed; bed.loop = false; bed.setAttribute('aria-hidden', 'true');
      sound = html('button', 'sound', SPK + '<span>Sound</span>'); sound.type = 'button'; sound.setAttribute('aria-pressed', soundOn ? 'true' : 'false'); sound.setAttribute('aria-label', 'Background music');
      sound.onclick = () => { soundOn = !soundOn; try { sessionStorage.setItem('sd-story-sound', soundOn ? 'on' : 'off'); } catch {} paintSound(); syncBed(true); wake(); };
      video.addEventListener('playing', () => syncBed(true)); video.addEventListener('pause', () => syncBed(false)); video.addEventListener('seeked', () => syncBed(!video.paused));
      video.addEventListener('ended', () => fadeBed()); video.addEventListener('timeupdate', () => { if (bed && !bed.paused && Math.abs(bed.currentTime - video.currentTime) > 1) bed.currentTime = video.currentTime; }); // only a real desync (a seek, a stall) is corrected; a small start lag is left alone so the bed never stutters
    }
    exit = html('button', 'exit', X + '<span>Leave</span>'); exit.type = 'button'; exit.setAttribute('aria-label', 'Leave Story Time'); exit.onclick = () => close();

    // Reduced motion, or no video: the film waits, and the written story is a click away.
    alt = el('div', 'alt');
    alt.append(el('p', 'lead', 'Story Time is a silent animated short. Your system asks for less motion, so it waits for you.'));
    const play = el('button', 'btn', 'Play the film'); play.type = 'button'; play.onclick = () => { root.classList.remove('still'); video.play().catch(() => root.classList.add('blocked')); };
    const read = el('details', 'read'); read.append(el('summary', '', 'Read the story instead'));
    story.transcript.forEach((t) => read.append(el('p', '', t)));
    alt.append(play, read);

    const sr = el('p', 'srtext'); sr.id = 'story-sr'; sr.textContent = story.transcript.join(' ');
    root.setAttribute('aria-describedby', 'story-sr');
    subs = el('div', 'subs'); subs.setAttribute('aria-live', 'off'); subs.append(el('span'));
    video.addEventListener('loadedmetadata', placeSubs); addEventListener('resize', placeSubs); if (window.ResizeObserver) new ResizeObserver(placeSubs).observe(root); // the cue follows the picture, whatever the height was when the film opened
    root.append(video, tap, exit, alt, sr, subs); if (bed) root.append(bed, sound); paintSound();
    video.addEventListener('timeupdate', showCue); video.addEventListener('seeked', showCue);
    if (story.subtitles) loadSubs(story.subtitles);
    document.body.append(root);
    root.addEventListener('pointermove', wake); root.addEventListener('pointerdown', wake);
  }
  // ----- Subtitles: a WebVTT file, parsed here and shown as two quiet lines that fade in and out -----
  function parseVTT(text) {
    const t = (v) => v.trim().split(':').reduce((a, b) => a * 60 + parseFloat(b), 0);
    const out = []; const blocks = text.replace(/\r/g, '').split(/\n\n+/);
    for (const b of blocks) {
      const lines = b.split('\n').filter(Boolean); const i = lines.findIndex((l) => l.includes('-->')); if (i < 0) continue;
      const [a, z] = lines[i].split('-->'); const body = lines.slice(i + 1).join('\n').replace(/<[^>]+>/g, '').trim();
      if (body) out.push({ start: t(a), end: t(z.split(' ')[0] || z), text: body });
    }
    return out.sort((x, y) => x.start - y.start);
  }
  function loadSubs(url) {
    fetch(url).then((r) => (r.ok ? r.text() : '')).then((txt) => { cues = txt ? parseVTT(txt) : []; subsLoaded = cues.length > 0; root.classList.toggle('subtitled', subsLoaded); showCue(); }).catch(() => {});
  }
  function showCue() {
    if (!subsLoaded || !video) return;
    const t = video.currentTime; let i = cues.findIndex((c) => t >= c.start && t < c.end);
    if (i === cueI) return; cueI = i;
    const span = subs.firstChild;
    if (i < 0) { subs.classList.remove('on'); return; }
    span.innerHTML = cues[i].text.split('\n').slice(0, 2).map((l) => l.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]))).join('<br>');
    subs.classList.add('on');
  }
  /** On a portrait phone the picture is letterboxed in the middle of the screen: the cue sits just under the picture, not far below it. */
  function placeSubs() {
    if (!subs || !root) return;
    const W = root.clientWidth, H = root.clientHeight, vw = video.videoWidth || 16, vh = video.videoHeight || 9;
    const ph = Math.min(H, W * vh / vw), gap = (H - ph) / 2; // the letterbox above and below the picture
    if (gap > 60) { subs.style.top = `calc(50% + ${Math.round(ph / 2) + 14}px)`; subs.style.bottom = 'auto'; } else { subs.style.top = ''; subs.style.bottom = ''; }
  }
  function paintSound() { if (!sound) return; sound.classList.toggle('off', !soundOn); sound.setAttribute('aria-pressed', soundOn ? 'true' : 'false'); sound.querySelector('span').textContent = soundOn ? 'Sound' : 'Muted'; sound.title = soundOn ? 'Mute the background music' : 'Turn the background music on'; }
  /** The bed follows the film: plays when the film plays (and sound is on), rests when it rests, at the film's time. */
  function syncBed(play) {
    if (!bed) return; clearInterval(fadeT); bed.volume = 1;
    if (!play || !soundOn || !opened || video.ended) { try { bed.pause(); } catch {} return; }
    try { if (Math.abs(bed.currentTime - video.currentTime) > 0.35) bed.currentTime = video.currentTime; } catch {}
    const p = bed.play(); if (p?.catch) p.catch(() => {}); // refused audio stays silent; the film is complete without it
  }
  function fadeBed() { if (!bed || bed.paused) return; clearInterval(fadeT); let v = bed.volume; fadeT = setInterval(() => { v -= .08; if (v <= 0) { clearInterval(fadeT); try { bed.pause(); } catch {} bed.volume = 1; } else bed.volume = v; }, 120); }
  function wake() { if (!root) return; root.classList.add('awake'); clearTimeout(hideT); hideT = setTimeout(() => root.classList.remove('awake'), 2600); }
  function onKey(e) {
    if (!opened) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); close(); return; }
    if (e.key === 'Tab') {
      const f = [...root.querySelectorAll('button, summary')].filter((n) => n.offsetParent !== null || n === exit);
      const first = f[0], lastEl = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || !root.contains(document.activeElement))) { e.preventDefault(); lastEl.focus(); }
      else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
      wake();
    }
    if (e.key === ' ' && document.activeElement === exit) return; // Space on the button activates it
    if (e.key === ' ' || e.key.toLowerCase() === 'k') { e.preventDefault(); video.click(); }
  }

  function open(origin) {
    if (opened) return;
    if (!root) build();
    opened = true; last = document.activeElement;
    const x = origin?.x ?? innerWidth / 2, y = origin?.y ?? innerHeight / 2;
    root.style.setProperty('--ox', Math.round(x) + 'px'); root.style.setProperty('--oy', Math.round(y) + 'px');
    root.classList.remove('held', 'rolling', 'paused', 'blocked', 'failed', 'on');
    root.hidden = false; document.body.classList.add('story-open');
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('on')));
    document.addEventListener('keydown', onKey, true);
    wake();
    video.preload = 'auto';
    try { video.load(); } catch {}
    try { video.currentTime = 0; } catch {}
    video.muted = true; if (bed) bed.preload = 'auto'; placeSubs();
    if (!reduce) { const p = video.play(); if (p?.catch) p.catch(() => root.classList.add('blocked')); }
    setTimeout(() => (reduce ? alt.querySelector('.btn') : exit).focus({ preventScroll: true }), 90);
  }
  function close() {
    if (!opened) return;
    opened = false; clearTimeout(holdT);
    try { video.pause(); } catch {}
    if (bed) { clearInterval(fadeT); try { bed.pause(); bed.currentTime = 0; } catch {} }
    document.removeEventListener('keydown', onKey, true);
    root.classList.remove('on'); document.body.classList.remove('story-open');
    const hide = () => { if (!opened) { root.hidden = true; root.classList.remove('held', 'rolling', 'paused'); } };
    if (reduce) hide(); else setTimeout(hide, 560);
    media(false);
    if (last && typeof last.focus === 'function' && document.contains(last)) last.focus({ preventScroll: true });
    last = null;
    try { onClose?.(); } catch {}
  }
  return { open, close, isOpen: () => opened, subtitles: (url) => { if (!root) build(); loadSubs(url); } };
}
