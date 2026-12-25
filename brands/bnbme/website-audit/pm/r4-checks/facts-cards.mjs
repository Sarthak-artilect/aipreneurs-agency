import { readFileSync, readdirSync } from 'node:fs';
const R='<workspace>/01_Projects/bnbme-revamp/clients/bnbme/';
const J=p=>JSON.parse(readFileSync(R+p,'utf8'));
const dec=s=>s.replace(/&#39;|&#x27;/g,"'").replace(/&amp;/g,'&').replace(/&quot;/g,'"');
const S=J('source/stay-prices.json'),P=J('source/products.json'),built=J('preview/src/lib/built-homes.json');
const pages=[['home','index.html'],['dubai','stays/dubai/index.html'],...built.map(h=>[h,`properties/${h}/index.html`])];
const mm={};const bad=(f,w,m)=>(mm[f]??=[]).push(w.slice(-12)+': '+m);let cards=0,fields=0;
const srcCache={};const srcOf=h=>srcCache[h]??=readFileSync(R+`source/content/properties__${h}.md`,'utf8');
const body=h=>srcOf(h).split('\n---\n').slice(1).join('');const ownRating=h=>{const m=body(h).match(/(\d(?:\.\d+)?) · (\d+) reviews?/);return m?[m[1],m[2]]:null};
const ownGF=h=>/Guest favourite/.test(body(h).split('About this home')[0]);
for(const [w,f] of pages){const html=readFileSync(R+'preview/dist/'+f,'utf8');
 for(const m of html.matchAll(/<article class="card[^"]*"[^>]*data-handle="([^"]+)"[\s\S]*?<\/article>/g)){
  cards++;const h=m[1],c=m[0];const p=P.find(x=>x.handle===h);if(!p){bad('nohome',w,h);continue}const pr=S.homes[h],st=p.stay;
  const price=(c.match(/data-price>([\s\S]*?)<\/span>\s*<\/span>|data-price>([\s\S]*?)<\/span>/)||[]);
  const ptxt=dec(c.replace(/[\s\S]*data-price/,'').replace(/<\/span>\s*(<span class="card__spec"|\n)[\s\S]*/,'').replace(/<[^>]+>/g,' ').replace(/^>/,'').replace(/\s+/g,' ').trim());
  const want=pr.kind==='nightly'?`from ${pr.label}`:pr.kind==='request'?null:pr.label;
  fields++;if(want&&!ptxt.replace(/ from /,' from ').includes(want.replace(' from ',' ').replace(/^from /,''))&&!ptxt.includes(want)){const lab=pr.label.split(' from ');if(!(ptxt.includes(lab[0].trim())&&(!lab[1]||ptxt.includes('from '+lab[1]))))bad('card-price',w,h.slice(-5)+' "'+ptxt+'" vs "'+pr.label+'"')}
  if(!want&&/AED \d/.test(ptxt))bad('card-price',w,h.slice(-5)+' request but '+ptxt);
  const spec=(c.match(/card__spec">([\s\S]*?)<\/span>\s*(?:<span class="card__rate|\n|<\/span)/)||[])[1]?.replace(/<[^>]+>/g,'');
  if(spec){fields++;const s=dec(spec);const b=s.match(/^(Studio|(\d+) bedrooms?)/);const sl=s.match(/sleeps (\d+)/);
   if(!(b&&(st.bedrooms===0?b[1]==='Studio':b[2]==String(st.bedrooms)))||!sl||sl[1]!=String(st.sleeps))bad('card-spec',w,h.slice(-5)+' "'+s+'" vs '+st.bedrooms+'/'+st.sleeps);
   if(/maid/.test(s)&&!/maid/i.test(srcOf(h)))bad('card-spec-maid',w,h.slice(-5)+' '+s)}
  const own=ownRating(h);const vr=(c.match(/Rated ([\d.]+) from (\d+) review/)||[]);fields++;
  if(own){if(vr[1]!==String(Number(own[0]))||vr[2]!==own[1])bad('card-rating',w,h.slice(-5)+` ${vr[0]} vs own ${own[0]}/${own[1]}`)}else if(vr[0])bad('card-rating',w,h.slice(-5)+` shows ${vr[0]}, own page none`);
  fields++;const gf=/Guest favourite/.test(c);if(gf!==ownGF(h))bad('card-gf',w,h.slice(-5)+` card ${gf} source ${ownGF(h)}`);
  fields++;const ar=(c.match(/card__area">([^<]*)/)||[])[1];if(ar!==undefined&&dec(ar)!==(st.area||'Dubai'))bad('card-area',w,h.slice(-5)+` ${ar} vs ${st.area}`);
 }}
console.log(cards,'cards',fields,'fields');for(const[k,v] of Object.entries(mm))console.log(k,v.length,[...new Set(v)].slice(0,12));
