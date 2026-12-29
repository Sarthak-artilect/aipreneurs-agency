// Story Time: the short film behind the coffee mug. A self-contained overlay with its own player.
// Lazy: nothing is built or fetched until open() is first called. Only ./lib.js is imported from the site.
// Media: /media/story/story-animatic.mp4 (animatic for now), story-poster.jpg, story.vtt. See clients/sarthak-dhama/story/.
import { el, html, reduce } from './lib.js';

const MEDIA = '/media/story/';
const TRANSCRIPT = [
  'Meet Sarthak Dhama. An ambitious kid from Meerut, with one thing he could never switch off: curiosity.',
  'School in Meerut, then college, then a first job as a customer experience analyst.',
  "The team he joined wasn't a tech team, and a lot of its work was done by hand. So he learned the CRM, found its APIs, and built small ways to make the repetitive stuff easier, for himself, then for his teammates. That's when automation stopped being a task and became a habit.",
  'He moved into the core product team, and the same question followed him to marketing, supply chain and sales: why does anyone have to do this by hand?',
  'Then came 2025, and AI changed how he worked. Workflows became agents. Experiments became systems. And he wanted to help others build with it too.',
  'Along the way he met Rohit Khatri, a mentor who opened doors. Together they started rohitkhatri.ai: an AI content channel with a highly automated pipeline. Voice, avatar and AI-assisted editing, with a person still calling every cut.',
  "At Green Soul, he helped the customer experience team spend less time on repetitive work, with voice agents and chatbots. With a colleague in marketing, he built an AI assistant that helps the team think through decisions. It supports the judgement; it doesn't replace it.",
  'The opportunities kept coming. A lawyer asked for help, so Sarthak built an ITR filing pilot, end to end. A LinkedIn conversation led to Artilect, an architecture studio: AI for their workflows, and a new website.',
  'With Rohit, he built The AiPreneurs School from scratch. The store is live; the programme is still a pilot. And now, The AiPreneurs Agency: an upcoming effort to make the technical side easier for growing brands.',
  "And that's where I am today. Still curious. Still hustling. Still figuring out how far this goes. I don't have the whole story yet, but I'm building it, one day at a time.",
];

const fmt = (t) => { t = Math.max(0, Math.floor(t || 0)); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; };
const icon = (d) => `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor">${d}</svg>`;
const I = {
  play: icon('<path d="M8 5v14l11-7z"/>'),
  pause: icon('<path d="M6 5h4v14H6zm8 0h4v14h-4z"/>'),
  sound: icon('<path d="M4 9v6h4l5 4V5L8 9zm11.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4z"/>'),
  muted: icon('<path d="M4 9v6h4l5 4V5L8 9zm12.6 3 2.7-2.7-1.4-1.4-2.7 2.7-2.7-2.7-1.4 1.4 2.7 2.7-2.7 2.7 1.4 1.4 2.7-2.7 2.7 2.7 1.4-1.4z"/>'),
  replay: icon('<path d="M12 5V1L7 6l5 5V7a5 5 0 1 1-5 5H5a7 7 0 1 0 7-7z"/>'),
  close: icon('<path d="M18.3 5.7 12 12l6.3 6.3-1.4 1.4L12 13.4l-6.3 6.3-1.4-1.4L10.6 12 4.3 5.7l1.4-1.4L12 10.6l6.3-6.3z"/>'),
};

/**
 * buildStory({ onClose, onMedia }) → { open(), close(), isOpen() }
 * onMedia(true) when playback starts, onMedia(false) on pause, end and close (the room pauses its jazz on true).
 */
export function buildStory({ onClose, onMedia } = {}) {
  let root = null, video = null, ui = null, last = null, opened = false, ccOn = true, sync = () => {};
  const media = (on) => { try { onMedia?.(on); } catch {} };

  function loadCSS() {
    if ([...document.styleSheets].some((sh) => /story(\.|-)/.test(sh.href || ''))) return; // already on the page
    if (import.meta.env) { import('./story.css').catch(() => {}); return; } // Vite (dev and build): split, loaded on demand
    const l = el('link'); l.rel = 'stylesheet'; l.href = new URL('./story.css', import.meta.url).href; document.head.append(l); // plain module page
  }
  function build() {
    loadCSS();
    root = el('section', 'story' + (reduce ? ' still' : ''));
    root.id = 'story'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', 'Story Time'); root.hidden = true;
    const back = el('div', 'back'); back.addEventListener('click', close);
    const panel = el('div', 'sheet'); panel.tabIndex = -1;

    const head = el('header', 'head');
    const titles = el('div', 'titles');
    titles.append(el('h2', 'title', 'Story Time'), el('p', 'sub', 'A short film about Sarthak Dhama'));
    const tag = el('span', 'chip tag', 'Animatic · scratch voice, not Sarthak');
    const x = html('button', 'x', I.close); x.type = 'button'; x.setAttribute('aria-label', 'Close Story Time'); x.addEventListener('click', close);
    head.append(titles, tag, x);

    const stage = el('div', 'stage');
    video = el('video'); video.preload = 'none'; video.playsInline = true; video.setAttribute('playsinline', ''); video.poster = MEDIA + 'story-poster.jpg';
    video.setAttribute('aria-label', 'Story Time, animatic with captions');
    const src = el('source'); src.src = MEDIA + 'story-animatic.mp4'; src.type = 'video/mp4';
    const track = el('track'); track.kind = 'captions'; track.src = MEDIA + 'story.vtt'; track.srclang = 'en'; track.label = 'English'; track.default = true;
    video.append(src, track);
    const big = html('button', 'big', I.play + '<span>Play</span>'); big.type = 'button'; big.setAttribute('aria-label', 'Play Story Time');
    big.addEventListener('click', () => toggle());
    stage.append(video, big);

    const bar = el('div', 'controls');
    const play = html('button', 'ctl play', I.play); play.type = 'button'; play.setAttribute('aria-label', 'Play'); play.addEventListener('click', () => toggle());
    const mute = html('button', 'ctl mute', I.sound); mute.type = 'button'; mute.setAttribute('aria-label', 'Mute'); mute.setAttribute('aria-pressed', 'false');
    mute.addEventListener('click', () => { video.muted = !video.muted; sync(); });
    const seek = el('input', 'seek'); seek.type = 'range'; seek.min = 0; seek.max = 1000; seek.step = 1; seek.value = 0; seek.setAttribute('aria-label', 'Seek');
    seek.addEventListener('input', () => { if (video.duration) video.currentTime = (seek.value / 1000) * video.duration; });
    const time = el('span', 'time', '0:00 / 0:00');
    const cc = html('button', 'ctl cc', '<b>CC</b>'); cc.type = 'button'; cc.setAttribute('aria-label', 'Captions'); cc.setAttribute('aria-pressed', 'true');
    cc.addEventListener('click', () => { ccOn = !ccOn; applyCC(); });
    const replay = html('button', 'ctl replay', I.replay); replay.type = 'button'; replay.setAttribute('aria-label', 'Replay from the start');
    replay.addEventListener('click', () => { video.currentTime = 0; video.play().catch(() => {}); });
    bar.append(play, mute, seek, time, cc, replay);

    const details = el('details', 'transcript');
    details.append(el('summary', '', 'Transcript'));
    const body = el('div', 'tbody');
    body.append(el('p', 'note', 'Third-person opening, first-person close. The voice in the animatic is a scratch computer voice, not Sarthak.'));
    TRANSCRIPT.forEach((t) => body.append(el('p', '', t)));
    details.append(body);

    panel.append(head, stage, bar, details);
    root.append(back, panel);
    document.body.append(root);
    ui = { panel, big, play, mute, seek, time, cc, x };

    // Player state → controls
    sync = () => {
      const playing = !video.paused && !video.ended;
      play.innerHTML = playing ? I.pause : I.play; play.setAttribute('aria-label', playing ? 'Pause' : 'Play');
      root.classList.toggle('playing', playing); root.classList.toggle('started', video.currentTime > 0 || playing);
      mute.innerHTML = video.muted ? I.muted : I.sound; mute.setAttribute('aria-label', video.muted ? 'Unmute' : 'Mute'); mute.setAttribute('aria-pressed', String(video.muted));
    };
    video.addEventListener('play', () => { sync(); media(true); });
    video.addEventListener('pause', () => { sync(); media(false); });
    video.addEventListener('ended', () => { sync(); root.classList.add('ended'); media(false); });
    video.addEventListener('volumechange', sync);
    video.addEventListener('timeupdate', () => { if (video.duration) seek.value = Math.round((video.currentTime / video.duration) * 1000); time.textContent = `${fmt(video.currentTime)} / ${fmt(video.duration)}`; });
    video.addEventListener('loadedmetadata', () => { time.textContent = `0:00 / ${fmt(video.duration)}`; applyCC(); });
    video.addEventListener('error', () => { root.classList.add('failed'); });
    video.textTracks?.addEventListener?.('addtrack', applyCC);
    sync();
  }

  function applyCC() {
    const t = video?.textTracks?.[0]; if (t) t.mode = ccOn ? 'showing' : 'hidden';
    root.classList.toggle('cc-off', !ccOn); ui.cc.setAttribute('aria-pressed', String(ccOn));
  }
  function toggle() {
    if (video.paused || video.ended) { root.classList.remove('ended'); video.play().catch(() => { root.classList.add('blocked'); }); }
    else video.pause();
  }

  // Keyboard: Esc closes (and goes no further, so the room does not also step back); Tab stays inside.
  function onKey(e) {
    if (!opened) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); close(); return; }
    if (e.key === 'Tab') {
      const f = [...root.querySelectorAll('button, input, summary, [tabindex="0"]')].filter((n) => !n.disabled && n.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], lastEl = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || !root.contains(document.activeElement))) { e.preventDefault(); lastEl.focus(); }
      else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
    }
  }
  function onFocus(e) { if (opened && root && !root.contains(e.target)) ui.big.focus(); }

  function open() {
    if (opened) return;
    if (!root) build();
    opened = true; last = document.activeElement;
    root.hidden = false; document.body.classList.add('story-open');
    requestAnimationFrame(() => root.classList.add('on'));
    document.addEventListener('keydown', onKey, true);
    document.addEventListener('focusin', onFocus);
    (ui.big.offsetParent ? ui.big : ui.sheet).focus({ preventScroll: true });
  }
  function close() {
    if (!opened) return;
    opened = false;
    try { video.pause(); } catch {}
    document.removeEventListener('keydown', onKey, true);
    document.removeEventListener('focusin', onFocus);
    root.classList.remove('on'); document.body.classList.remove('story-open');
    const hide = () => { if (!opened) root.hidden = true; };
    if (reduce) hide(); else setTimeout(hide, 260);
    media(false);
    if (last && typeof last.focus === 'function' && document.contains(last)) last.focus({ preventScroll: true });
    last = null;
    try { onClose?.(); } catch {}
  }
  return { open, close, isOpen: () => opened };
}
