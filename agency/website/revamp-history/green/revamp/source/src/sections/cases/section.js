// Shopify port: none (Port: static). Would be sections/case-stack.liquid (blocks: eyebrow, title, line, tone, mock, link).
// Already running (owner review 2026-10-31: the text plates were rejected). Four LIVE systems from
// portfolio-projects.ts.txt plus one built-to-brief offer (customer experience), shown as work, not as write-ups: each plate is a full colour panel with a short title and
// one line on the left and the system itself on the right, a small UI that runs when the plate lands. Stakewise is a
// masked real screen and the School plate a real screenshot of the live site. The Codilar stack stays: each plate rides up over the last (CSS sticky),
// the one beneath shrinks and darkens (scrub true desktop, .25 phone, §3).
// The mocks are diagrams of how each system works: labels come from the source flow, and they carry no numbers, no
// metrics, no client names. Green Soul is never named (§0); the School is named and linked (cursor "View" only there).
// Phone (same pass, gsap.matchMedia): the same stack, copy above the mock; a plate taller than the screen gets
// top = min(72px, 100svh - h - 12px) so it scrolls to its end before it sticks. Reduced motion: plain stack, mocks finished.
import './section.css';
import { cases, casesIntro } from '../../lib/content.js';
import { escapeHtml, media } from '../../lib/data.js';
import { chapterTag } from '../../lib/logo.js';
import { gsap, mm, DESK_Q, PHONE_Q, ScrollTrigger, prefersReduced, lineRise } from '../../lib/motion.js';

const tick = '<svg class="m-tick" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3.2L13 4.6" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
const windowBar = (t) => `<div class="m-bar"><span></span><span></span><span></span><b>${escapeHtml(t)}</b></div>`;

const MOCKS = {
  ticket: (c) => `${windowBar(c.flow[0])}
    <div class="m-wh m-wh--ticket">
      <dl class="m-card m-step"><div><dt>Customer</dt><dd>Asks in the ticket</dd></div><div><dt>Agent</dt><dd>Raises the order here</dd></div><div><dt>Progress</dt><dd>Shows in the same ticket</dd></div></dl>
      <svg class="m-links" viewBox="0 0 100 200" preserveAspectRatio="none" aria-hidden="true"><path class="m-link" pathLength="1" d="M0 100C50 100 50 25 100 25M0 100C50 100 50 75 100 75M0 100C50 100 50 125 100 125M0 100C50 100 50 175 100 175"/></svg>
      <ol class="m-track" role="list">${c.flow.slice(1).map((f) => `<li class="m-step"><span class="m-node">${tick}</span>${escapeHtml(f)}</li>`).join('')}</ol>
    </div>`,
  warehouse: (c) => `${windowBar('One warehouse')}
    <div class="m-wh">
      <ul class="m-sources" role="list">${c.flow[0].map((f) => `<li class="m-step">${escapeHtml(f)}</li>`).join('')}</ul>
      <svg class="m-links" viewBox="0 0 100 200" preserveAspectRatio="none" aria-hidden="true"><path class="m-link" pathLength="1" d="M0 25C50 25 50 100 100 100M0 75C50 75 50 100 100 100M0 125C50 125 50 100 100 100M0 175C50 175 50 100 100 100"/></svg>
      <div class="m-core m-step"><svg viewBox="0 0 60 70" aria-hidden="true"><ellipse cx="30" cy="12" rx="26" ry="9"/><path d="M4 12v46c0 5 12 9 26 9s26-4 26-9V12M4 35c0 5 12 9 26 9s26-4 26-9"/></svg>${escapeHtml(c.flow[1])}</div>
      <div class="m-tests m-step"><b>${escapeHtml(c.flow[2])}</b><ul role="list"><li>${tick}</li><li>${tick}</li><li>${tick}</li></ul></div>
    </div>`,
  stakewise: () => `${windowBar('Stakewise · AI Insights')}
    <img class="m-shot" src="${media('case-stakewise-1680.webp')}" width="1680" height="1104" alt="Stakewise AI Insights screen: ad actions ranked by money at stake, each with Approve and Deny. Client data masked." loading="lazy" decoding="async">`,
  cx: (c) => `${windowBar('Customer experience')}
    <div class="m-wh">
      <ul class="m-sources" role="list">${c.flow[0].map((f) => `<li class="m-step">${escapeHtml(f)}</li>`).join('')}</ul>
      <svg class="m-links" viewBox="0 0 100 200" preserveAspectRatio="none" aria-hidden="true"><path class="m-link" pathLength="1" d="M0 35C50 35 50 100 100 100M0 100H100M0 165C50 165 50 100 100 100"/></svg>
      <div class="m-core m-step"><svg viewBox="0 0 60 60" aria-hidden="true"><path d="M8 8h44a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4H26L14 56V44H8a4 4 0 0 1-4-4V12a4 4 0 0 1 4-4z"/><path d="M18 26h.01M30 26h.01M42 26h.01" stroke-width="5" stroke-linecap="round"/></svg>${escapeHtml(c.flow[1])}</div>
      <div class="m-tests m-step"><b>${escapeHtml(c.flow[2])}</b><ul role="list"><li>${tick}</li></ul><b>${escapeHtml(c.flow[3])}</b><ul role="list"><li>${tick}</li></ul></div>
    </div>`,
  site: (c) => `${windowBar(c.link.host)}
    <img class="m-shot" src="${media('case-school-1280.webp')}" width="1280" height="711" alt="The AiPreneurs School home page" loading="lazy" decoding="async">`,
};

function plate(c, i) {
  const link = c.link
    ? `<a class="plate__link btn btn--ghost" href="${c.link.href}" target="_blank" rel="noopener" data-cursor="View">${escapeHtml(c.link.label)}<span class="visually-hidden"> (${escapeHtml(c.link.host)}, opens in a new tab)</span></a>`
    : '';
  return `
    <li class="plate plate--${c.tone}" style="--i:${i}" data-i="${i}">
      <article class="plate__in" aria-labelledby="plate-${i}">
        <div class="plate__copy">
          <header class="plate__top">
            <span class="pill plate__live"><span class="plate__dot" aria-hidden="true"></span>${escapeHtml(c.pill || 'Live')}</span>
            <p class="plate__eyebrow">${escapeHtml(c.eyebrow)}</p>
          </header>
          <h3 class="plate__title" id="plate-${i}">${escapeHtml(c.title)}</h3>
          <p class="plate__line">${escapeHtml(c.line)}</p>
          ${link}
        </div>
        <div class="plate__mock" ${['site', 'stakewise'].includes(c.mock) ? '' : 'aria-hidden="true"'}><div class="m-win m-win--${c.mock}">${MOCKS[c.mock](c)}</div></div>
        <span class="plate__shade" aria-hidden="true"></span>
      </article>
    </li>`;
}

export function render() {
  return `
<section class="cases" id="work" data-section="cases" data-scheme="night" data-chapter="3" aria-labelledby="cases-title">
  <header class="cases__head">
    ${chapterTag(3, 'Ahead')}
    <h2 class="cases__title t-h1" id="cases-title">${escapeHtml(casesIntro.title)}</h2>
  </header>
  <ol class="cases__stack" role="list">${cases.map(plate).join('')}
  </ol>
</section>`;
}

export function mount(el) {
  const plates = [...el.querySelectorAll('.plate')];
  lineRise(el.querySelector('.cases__title'));
  if (prefersReduced()) { plates.forEach((p) => p.classList.add('is-lit')); return; }

  /* The mock runs when its plate lands: steps light in order, bars grow, links draw. */
  const run = (p, on) => {
    p.classList.toggle('is-lit', on);
    const steps = p.querySelectorAll('.m-step');
    const links = p.querySelectorAll('.m-link');
    const shot = p.querySelector('.m-shot');
    gsap.to(steps, { autoAlpha: on ? 1 : 0.22, y: on ? 0 : 10, duration: on ? 0.55 : 0.25, stagger: on ? 0.2 : 0, ease: 'power3.out', overwrite: true });
    if (links.length) gsap.to(links, { strokeDashoffset: on ? 0 : 1, duration: 1, ease: 'power3.inOut', overwrite: true });
    if (shot) gsap.to(shot, { yPercent: on ? 0 : 7, scale: on ? 1 : 1.06, duration: 1.1, ease: 'power3.out', overwrite: true });
  };

  mm.add({ desk: DESK_Q, phone: PHONE_Q }, (c) => {
    const phone = c.conditions.phone;
    const fit = () => plates.forEach((p) => p.style.setProperty('--h', `${p.firstElementChild.offsetHeight}px`));
    if (phone) { fit(); addEventListener('resize', fit); }
    plates.forEach((p) => {
      gsap.set(p.querySelectorAll('.m-step'), { autoAlpha: 0.22, y: 10 });
      gsap.set(p.querySelectorAll('.m-link'), { strokeDasharray: 1, strokeDashoffset: 1 });
    });
    const sts = [];
    plates.forEach((p, i) => {
      sts.push(ScrollTrigger.create({ trigger: p, start: phone ? 'top 70%' : 'top 45%', onEnter: () => run(p, true), onLeaveBack: () => run(p, false) }));
      if (i < plates.length - 1) {
        const stickTop = () => `top ${Math.round(Math.max(innerHeight * 0.1, (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 72) + 12) + 25 * (i + 1))}px`; // the incoming plate's sticky top (as in section.css)
        const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: {
          trigger: plates[i + 1], start: 'top bottom', end: phone ? 'top 20%' : stickTop, scrub: phone ? 0.25 : true } });
        tl.to(p.firstElementChild, { scale: 1 - (plates.length - i) * 0.03 }, 0)
          .fromTo(p.querySelector('.plate__shade'), { opacity: 0 }, { opacity: 0.5 }, 0);
        sts.push(tl.scrollTrigger);
      }
    });
    return () => { removeEventListener('resize', fit); sts.forEach((s) => s.kill()); };
  });
}
