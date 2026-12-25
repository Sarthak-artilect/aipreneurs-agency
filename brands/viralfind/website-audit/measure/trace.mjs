import fs from 'fs';
const F = '<workspace>/01_Projects/viralfind-revamp/clients/viralfind/source/';
const J = (f) => JSON.parse(fs.readFileSync(F + 'facts/' + f, 'utf8'));
const page = fs.readFileSync(F + 'content/home.md', 'utf8');
const samples = J('samples.json'), creators = J('creators.json'), plans = J('plans.json'), captured = J('captured.json'), launch = J('launch.json'), insights = J('insights.json');
const allFacts = ['samples', 'creators', 'plans', 'captured', 'launch', 'insights', 'plans-aside', 'appmarks'].map((f) => fs.readFileSync(F + 'facts/' + f + '.json', 'utf8')).join('\n');
const fmtV = (k) => (k >= 1000 ? `${+(k / 1000).toFixed(2)}M`.replace(/(\.\d)0M/, '$1M') : `${Math.round(k)}K`);
const ok = new Set();
const add = (...a) => a.forEach((x) => ok.add(String(x)));
for (const n of samples) for (const v of n.videos) {
  const m = v.views / v.usual;
  add(`${(Math.round(m * 10) / 10).toFixed(1)}×`);
  const vv = v.views >= 1000 ? (v.views / 1000).toFixed(1).replace('.0', '') + 'M' : Math.round(v.views) + 'K';
  add(vv, v.views >= 1000 ? (v.views / 1000).toFixed(2).replace(/0$/, '') + 'M' : '');
  add(v.usual >= 1000 ? (v.usual / 1000).toFixed(2).replace(/0$/, '').replace(/\.$/, '') + 'M' : Math.round(v.usual) + 'K');
  add(Math.round(v.likes / 1000) + 'K', String(v.comments), `${((v.likes + v.comments) / (v.views * 1000) * 100).toFixed(1)}%`, `${((v.likes + v.comments) / (v.views * 1000) * 100).toFixed(2)}%`);
  add(`${Math.floor(v.secs / 60)}:${String(v.secs % 60).padStart(2, '0')}`);
}
for (const c of creators) add(c.followers);
for (const [h, c] of Object.entries(captured.creators)) add(c.followers);
add('₹999', '$19', '₹1,999', '$39', '25', '60', '15', '50', '2.4×', '3.3×', '1', '3', '18', '14', '8', '7', '5', '4', '5/5', '4/5', '2/5', '3/5');
// tokens from the page text
const tokens = [...page.matchAll(/(₹\s?[\d,]+|\$\s?\d+|\d+(?:\.\d+)?(?:×|%|[KMkm]\b|m\b)|@[a-z0-9._]+)/g)].map((m) => m[0]);
const uniq = [...new Set(tokens)];
const un = uniq.filter((t) => !ok.has(t) && !ok.has(t.replace(/\s/g, '')) && !(t.startsWith('@') && allFacts.includes(t.slice(1))));
console.log('tokens', tokens.length, 'unique', uniq.length, 'untraced by computed set', un.length);
console.log(un.join('  '));
// names: capitalised phrases
const names = ['Varun Mayya', 'Rourke Sefton-Minns', 'Ankur Warikoo', 'Alex Hormozi', 'Raj Shamani', 'Rohit Khatri', 'Upscalio', 'Microsoft', 'Xbox Commerce', 'TEDx', 'UNESCO', 'Delhi', 'ChatGPT', 'Claude', 'MCP', 'Instagram', 'Nvidia', 'Jensen', 'Steve Jobs', 'Costco', 'Chris Heria', 'Huda'];
for (const n of names) console.log(n.padEnd(22), 'page', page.includes(n), 'facts', allFacts.includes(n));
for (const s of ['Yearly', '2 months free', 'Flagship plan', 'Catalog discovery', 'Video & profile intelligence', 'Integration preview', 'Third-party marks', 'Sign-up is not connected', 'Sample lesson outlines', 'Founder content examples', 'Creative observations suggest hypotheses', 'Private review version', 'Try the demo without an account', 'before applicable taxes', 'week 49', 'normally', 'Outlier = ', 'Top 1', 'Show all 8 features']) console.log(s.padEnd(42), 'page', page.includes(s), 'facts', allFacts.includes(s));
