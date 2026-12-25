// A home chapter: a small window (a view strip with two sheers, the area name that widens, the count and three view tags), then a snap rail of store
// cards and the links into the collection. Used by palm, downtown, marina-bay and groups (DESIGN-DIRECTION §4.2 "The view widens").
// The open frame is the CSS default; html.motion-ok waits only while the head is below the screen (lib/motion-core.js initReveals, data-reveal="open").
// Port: components/home/ChapterRail.tsx.
import { escapeHtml, img, linkAttrs, lqipStyle } from './data.js';
import { homeRail } from './card.js';
import { railArrows, mountRailArrows } from './rail.js';
import { FIT_HEAD } from './views.js';

const strip = (file, alt) => {
  const f = `${file}.webp`;
  const s = (ext) => [480, 960].map((w) => `${img(`${file}-s${w}.${ext}`)} ${w}w`).join(', ');
  const t = (ext) => `${img(`${file}-t960.${ext}`)} 960w, ${img(`${file}-t1440.${ext}`)} 1440w`;
  return `<picture class="chead__pic"${lqipStyle(f)}>
    <source type="image/avif" media="(min-width: 768px)" srcset="${t('avif')}" sizes="100vw"><source type="image/webp" media="(min-width: 768px)" srcset="${t('webp')}" sizes="100vw">
    <source type="image/avif" srcset="${s('avif')}" sizes="100vw">
    <img src="${img(`${file}-s960.webp`)}" srcset="${s('webp')}" sizes="100vw" width="960" height="200" alt="${escapeHtml(alt)}" loading="lazy" decoding="async">
  </picture>`;
}

/** @param {{id:string, section:string, file:string, alt:string, lines:string[], count:string, tags:string[], rows:object[], links:{label:string,path:string,value:string}[], railLabel:string, track:string}} c */
export function chapter(c) {
  const fit = FIT_HEAD[c.id] ?? 0.08;
  return `<section class="chap home-sec" data-section="${c.section}" aria-labelledby="${c.id}-h">
  <div class="chead" data-reveal="open" data-reveal-at=".5">
    <div class="chead__strip" aria-hidden="false">${strip(c.file, c.alt)}<span class="chead__sheer chead__sheer--l" aria-hidden="true"></span><span class="chead__sheer chead__sheer--r" aria-hidden="true"></span></div>
    <h2 class="chead__name area-word" id="${c.id}-h" style="--fit:${fit}">${c.lines.map((l) => `<span class="chead__l">${escapeHtml(l)}</span>`).join('')}</h2>
    <p class="chead__count">${escapeHtml(c.count)}</p>
    ${c.tags?.length ? `<ul class="chead__tags" role="list">${c.tags.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}</ul>` : ''}
    ${railArrows(c.railLabel, `${c.id}-rail`)}
  </div>
  <div class="chap__rail" id="${c.id}-rail" data-rail>${homeRail(c.rows, { track: c.track, sizes: '(min-width:1024px) 22vw, 64vw', headingLevel: 3 })}</div>
  <p class="chap__links">${c.links.map((l) => `<a class="sec-link" ${linkAttrs(l.path)} data-track="home_rail_see_all" data-track-value="${l.value}">${escapeHtml(l.label)}<span aria-hidden="true"> →</span></a>`).join('')}</p>
</section>`;
}

export function mountChapter(el) { mountRailArrows(el, () => el.querySelector('.rail')); }
