// One hidden sprite, so a tile costs one <use> however many there are (H-28). The colours are the state's token, and
// the stroke stays one width at any tile size. State reads by shape first, so it holds in greyscale.
const box = 'x=".75" y=".75" width="42.5" height="42.5" fill="none" stroke-width="1.5" vector-effect="non-scaling-stroke"';

// An outline is inset by half its stroke, so its box would sit .75 off a solid tile's. The flight reads tile rects, and
// a row must measure as one straight line.
const bound = '<rect width="44" height="44" fill="none"/>';

export const renderSymbols = () => `<svg class="syms" aria-hidden="true" focusable="false"><defs>
<pattern id="sym-hatch-late" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V8" stroke="var(--late)" stroke-width="3"/></pattern>
<symbol id="sym-done" viewBox="0 0 44 44"><rect width="44" height="44" fill="var(--ink)"/></symbol>
<symbol id="sym-now" viewBox="0 0 44 44">${bound}<rect width="22" height="44" fill="var(--now)"/><rect ${box} stroke="var(--now)"/></symbol>
<symbol id="sym-next" viewBox="0 0 44 44">${bound}<rect ${box} stroke="var(--rule)"/></symbol>
<symbol id="sym-late" viewBox="0 0 44 44"><path d="M-4 16 16-4M-4 34 34-4M6 42 42 6M24 48 48 24" fill="none" stroke="var(--late)" stroke-width="2.5"/></symbol>
<symbol id="sym-break" viewBox="0 0 8 16"><path d="M1 12 5 4M4 12 8 4" fill="none" stroke="var(--ink-2)" stroke-width="1.5"/></symbol>
<symbol id="sym-up" viewBox="0 0 12 12"><path d="M6 1.5 11.5 11H.5z" fill="var(--late)"/></symbol>
</defs></svg>`;

// Tab icon: done, half, hollow, on a paper plate so it holds in a dark tab bar. Replaceable under OD-12.
const ICON = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' fill='#EEEFEA'/><rect x='2' y='11' width='9' height='10' fill='#0D1013'/><rect x='12' y='11' width='4' height='10' fill='#3A5BFF'/><rect x='12.5' y='11.5' width='8' height='9' fill='none' stroke='#3A5BFF'/><rect x='22.5' y='11.5' width='8' height='9' fill='none' stroke='#7C8187'/></svg>`;
export const FAVICON = `data:image/svg+xml,${ICON.replace(/#/g, '%23').replace(/</g, '%3C').replace(/>/g, '%3E')}`;
