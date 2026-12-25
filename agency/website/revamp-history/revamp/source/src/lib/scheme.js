// Scheme swap (DESIGN-DIRECTION §2.2; pattern from Underneat lib/scheme.js, rebuilt here).
// Sections carry data-scheme="night" | "paper" for their own surface. The fixed header follows whatever surface is
// under it: logo white on night, kit green on paper, CTA inks flip with it. Sections that change scheme mid-scroll
// (the hero's white stroke 3) call setHeaderScheme() themselves and add data-scheme-manual so the watcher skips them.
import { ScrollTrigger } from './motion.js';

let header = null;

export function setHeaderScheme(scheme) {
  header ??= document.querySelector('.site-header');
  if (header && header.dataset.scheme !== scheme) header.dataset.scheme = scheme;
}

/** Watch every [data-scheme] section in root; whichever sits under the header's middle line sets the header scheme. */
export function watchSchemes(root = document.getElementById('app')) {
  if (!root) return;
  const line = () => (header?.offsetHeight || 64) / 2;
  root.querySelectorAll(':scope > [data-scheme]:not([data-scheme-manual]), :scope > * > [data-scheme]:not([data-scheme-manual])').forEach((sec) => {
    ScrollTrigger.create({
      trigger: sec,
      start: () => `top ${line()}px`,
      end: () => `bottom ${line()}px`,
      onToggle: (self) => { if (self.isActive) setHeaderScheme(sec.dataset.scheme); },
    });
  });
}
