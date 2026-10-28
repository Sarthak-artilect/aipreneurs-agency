// The Plan Line (M2, DD §4.3): the glow line that leaves the human node becomes the page spine. Markup only;
// CSS (styles/lanes.css "Plan Line") fills each segment with a scroll-driven view() timeline (0 KB JS) and
// initReveals lights the node. Phones: left gutter (x = 12 px); desktop: the content edge.
// On Paper it turns --taps-green via --accent-line. Reduced motion / no support: full line, nodes lit.
// Port: a snippet rendered at the top of each section (decorative, aria-hidden).

/** Plan Line segment for one section. human: the marigold node (How it works step 2, Human Node band). */
export function planLine({ node = true, human = false, cls = '' } = {}) {
  return `<div class="plan-line${cls ? ` ${cls}` : ''}" aria-hidden="true"><span class="plan-line__seg"></span>${
    node ? `<span class="plan-line__node${human ? ' plan-line__node--human' : ''}" data-reveal></span>` : ''}</div>`;
}
