import { readFileSync, readdirSync } from 'node:fs';
const R='<workspace>/01_Projects/bnbme-revamp/clients/bnbme/';
const J=p=>JSON.parse(readFileSync(R+p,'utf8'));
const dec=s=>s.replace(/&#39;|&#x27;/g,"'").replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&nbsp;/g,' ');
const vis=h=>dec(h.replace(/<script[\s\S]*?<\/script>/g,'').replace(/<style[\s\S]*?<\/style>/g,'').replace(/<(\/?(div|section|article|p|h\d|li|a|span|button|figure|header|footer|ul|nav|main|dt|dd|blockquote|cite|small|time|b|strong|em))\b[^>]*>/g,'\n').replace(/<[^>]+>/g,' ')).split('\n').map(s=>s.replace(/\s+/g,' ').trim()).filter(Boolean);
const S=J('source/stay-prices.json'),P=J('source/products.json'),built=J('preview/src/lib/built-homes.json');
const src=h=>dec(readFileSync(R+`source/content/properties__${h}.md`,'utf8').split('\n---\n').slice(1).join('\n'));
const res={pages:0,fields:0,mm:{}};const bad=(f,h,m)=>{(res.mm[f]??=[]).push(h.slice(-5)+': '+m)};
const chk=(f,h,ok,m)=>{res.fields++;if(!ok)bad(f,h,m)};
for(const h of built){
  const p=P.find(x=>x.handle===h),st=p.stay,pr=S.homes[h],s=src(h);
  const html=readFileSync(R+`preview/dist/properties/${h}/index.html`,'utf8');const L=vis(html);const T=L.join('\n');res.pages++;
  const title=(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)||[])[1];
  chk('title',h,title&&dec(title.replace(/<[^>]+>/g,'').trim())===p.title,`${title} vs ${p.title}`);
  const ti=(html.match(/<title>([\s\S]*?)<\/title>/)||[])[1]||'';chk('doc-title',h,dec(ti).includes(p.title),ti);
  // price
  const want=pr.kind==='nightly'?`from ${pr.label}`:pr.kind==='request'?null:pr.label;
  if(pr.kind==='request')chk('price',h,/Price on request|Ask us for dates/.test(T)&&!/AED [\d,]+ · /.test(T.split('Before you book')[0]),'request home shows price? ');
  else chk('price',h,T.includes(want),`want "${want}" lines: ${L.filter(l=>/AED [\d,]+ ·|from AED/.test(l)).slice(0,2)}`);
  chk('no-total',h,!/\btotal\b/i.test(T),(T.match(/.{30}\btotal\b.{30}/i)||[])[0]);
  chk('no-recently',h,!/Recently booked/i.test(T),'Recently booked');
  // rating from own page
  const m=s.match(/(\d(?:\.\d+)?) · (\d+) reviews?/);
  const rm=L.slice(0,L.findIndex(l=>/Price for your dates|^Dates/.test(l))).join('\n').match(/Rated ([\d.]+) from (\d+) reviews?/);
  if(m)chk('rating',h,rm&&rm[1]===String(Number(m[1]))&&rm[2]===m[2],`page ${rm&&rm[0]} vs own ${m[0]} (products ${p.rating}/${p.review_count})`);
  else chk('rating',h,!rm||false,`page ${rm&&rm[0]} but own page has none`);
  // area/city
  const crumbs=T; 
  chk('city',h,T.includes('Dubai'),'no Dubai');
  if(st.area)chk('area',h,T.includes(st.area),`area ${st.area} missing`);
  // meta line
  const meta=L.find(l=>/Sleeps \d/.test(l)&&/bathroom/.test(l))||'';
  chk('sleeps',h,new RegExp(`Sleeps ${st.sleeps}\\b`).test(meta),`${meta} vs sleeps ${st.sleeps}`);
  chk('sleeps-source-text',h,new RegExp(`${st.sleeps} guests`).test(s),`source text lacks ${st.sleeps} guests`);
  const bt=st.bathrooms; chk('bathrooms',h,new RegExp(`${bt} bathroom`).test(meta)||/needs client input/.test(T),`${meta} vs baths ${bt}`);
  const bedlabel=st.bedrooms===0?'Studio':st.bedrooms+' bedroom';
  const hm=L.find(l=>/ · .*(Dubai|, )/.test(l)&&/(bedroom|Studio)/.test(l)&&!/sleeps/.test(l))||'';
  chk('bedrooms',h,new RegExp(st.bedrooms===0?'Studio':st.bedrooms+' bedroom').test(hm),`${hm} vs bedrooms ${st.bedrooms}`);
  // guest favourite
  const srcGF=/Guest favourite/.test(s.split('About this home')[0]);
  const pageGF=/Guest favourite/.test(meta+L.slice(0,40).join(' ')) ;
  const heroGF=L.some(l=>/Guest favourite/.test(l)&&L.indexOf(l)<45);
  chk('guest-fav',h,heroGF===srcGF,`page ${heroGF} source ${srcGF}`);
  // pets
  const srcPets=/Pets welcome/.test(s.split('About this home')[0]);
  chk('pets',h,(/Pets welcome/.test(T))===srcPets&&srcPets===!!st.pets_allowed,`page ${/Pets welcome/.test(T)} src ${srcPets} data ${st.pets_allowed}`);
  const srcPetFee=/fee for pets[^.]*/i.exec(s); const pagePetFee=/Pets\s+(USD 100 cleaning[^\n]*)/.exec(T);
  chk('pet-fee',h,!!srcPetFee===!!pagePetFee,`src ${srcPetFee&&srcPetFee[0]} page ${pagePetFee&&pagePetFee[0]}`);
  const srcTour=/Tourism Fee amount of AED (\d+)/i.exec(s),pageTour=/Dubai tourism fee\s+AED (\d+) a night/.exec(T);
  chk('tourism-fee',h,!!srcTour===!!pageTour&&(!srcTour||srcTour[1]===pageTour[1]),`src ${srcTour&&srcTour[0]} page ${pageTour&&pageTour[0]}`);
  chk('1272',h,!/1,270/.test(T)&&(!/1,27\d/.test(T)||/1,272/.test(T)),'review total '+(T.match(/1,2\d\d/g)||[]));
  // quotes word-for-word: any line ending with Airbnb/Booking attribution preceded by quote
  const qs=[];for(let i=0;i<L.length;i++){if(/^\S.* · [A-Z][a-z]+ 20\d\d · (Airbnb|Booking\.com) /.test(L[i])||/ · [A-Z][a-z]+ 20\d\d · (Airbnb|Booking)/.test(L[i])){qs.push(L[i-1]);}}
  const norm=x=>x.replace(/[’‘]/g,"'").replace(/\s+/g,' ').replace(/^…/,'').trim();const ns=norm(s);
  for(const q of qs){if(!q)continue;res.fields++;const parts=norm(q).split('…').map(x=>x.trim()).filter(Boolean);if(!parts.every(x=>ns.includes(x)))bad('quote',h,q.slice(0,90));}
  // replies
  for(const mm of T.matchAll(/bnbme replied\s*·?\s*([^\n]{20,})/g)){res.fields++;if(!ns.includes(norm(mm[1]).slice(0,60)))bad('reply',h,mm[1].slice(0,80));}
}
// listing + collection
const dub=vis(readFileSync(R+'preview/dist/stays/dubai/index.html','utf8')).join('\n');res.pages++;
const idx=J('preview/dist/dubai-index.json');
let n=0;for(const r of idx.rows){n++;const pr=S.homes[r.h];const want=pr.kind==='nightly'?`from ${pr.label}`:pr.kind==='request'?'Price on request':pr.label;res.fields++;if(r.p!==want)bad('index-price',r.h,r.p+' vs '+want);
 const pp=P.find(x=>x.handle===r.h);res.fields++; if(r.a!==(pp.stay.area||'Dubai'))bad('index-area',r.h,r.a+' vs '+pp.stay.area)}
console.log(JSON.stringify(res,null,1));
console.log('idx keys',Object.keys(idx), JSON.stringify(idx.rows[0]));
