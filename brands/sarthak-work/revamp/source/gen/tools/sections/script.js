// The page's only JavaScript, first-party and inline. The script may reveal a pre-rendered element or change a class,
// never sort or filter (§5.7). Budget for everything: 5.2 KB minified, 2.6 KB gzipped (§4.6).
// The strings are hand-minified because the generator has no build step. Notes live here, not in the output.

// In <head>, before first paint, so ghosts never flash. No `fly` means two finished charts, nothing dimmed.
// These are global on purpose: D, H and the "calm" answer Z are used again by the page script, so they cost one copy.
export const HEAD_SCRIPT = `var D=document,H=D.documentElement,Z=matchMedia('(prefers-reduced-motion:reduce)').matches||navigator.connection?.saveData;Z||location.hash||H.classList.add('fly')`;

// `ds` is the one date function: whole days from the reader's IST today to an ISO date. WORDS, AGE, the board and the
// rail all read it. `en-CA` formats as YYYY-MM-DD, the same day shared.js computes as istDay().
const CORE = `var day=864e5,T=new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Kolkata'}),iso=Date.parse,today=iso(T),q=(s,e=D)=>[...e.querySelectorAll(s)],$=s=>D.querySelector(s),J=(e,k)=>e.getAttribute('data-'+k),C=(e,c,o)=>e.classList.toggle(c,o),ds=s=>(iso(s)-today)/day,Y=(e,t)=>{e.textContent=t;e.style.setProperty('--w',t.length)},E=addEventListener,M=Math.max,bx=e=>{var r=e.getBoundingClientRect();return{x:r.left,y:r.top+scrollY,w:r.width,h:r.height}},rel=e=>{var w=e[0]=='w',n=ds(w?e.slice(5):e);return w?n>7||n<-6?0:n>0?'Next week':'This week':n==1?'Tomorrow':n?0:'Today'};`;

// rel, in CORE, has the same rules as relWord() in facts.js. Dates are written absolute, so the page is true without this, and a late date
// stays absolute (H-3). 0 means keep the date, which is also the answer for anything past.
const WORDS = `q('[data-eta]').forEach(e=>{var r=rel(J(e,'eta'));r&&Y(e,r)});`;

// Stale page: the age is computed and stated, with no threshold judgement. The element keeps its space, so no shift.
// `a` is days since the build: the rail and the headline read it too.
const AGE = `var a=-ds(J($('.mast'),'built')),ago=(n,w='ago')=>n+' day'+(n>1?'s ':' ')+w;
if(a>0)$('.age').textContent=ago(a);
q('[data-ago]').forEach(e=>{var n=-ds(J(e,'ago'));if(n>=0&&n<7)e.textContent='last activity '+(n?ago(n):'today')});`;

const HASH = `var O=()=>{var e=D.getElementById(location.hash.slice(1)),p=e;if(e?.open!=null){for(;p;p=p.parentElement.closest('details'))p.open=!0;e.scrollIntoView()}};
E('hashchange',O);O()`;

// `extra` runs between the skeleton's parts, in run order: late state, big word, needle, stale headline, Landing.
export const script = (extra = []) => `(()=>{${[CORE, WORDS, AGE, ...extra, HASH].join('').replace(/\n/g, '')}})()`;
