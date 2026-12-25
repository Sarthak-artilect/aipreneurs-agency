const o=require("./states.json"), g=require("./ground.json");
const lin=v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)};
const L=c=>0.2126*lin(c[0])+0.7152*lin(c[1])+0.0722*lin(c[2]);
const cr=(a,b)=>{const x=L(a),y=L(b);return +((Math.max(x,y)+0.05)/(Math.min(x,y)+0.05)).toFixed(2)};
const hx=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));
const hex=c=>'#'+c.map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');
const mean=a=>[0,1,2].map(k=>a.reduce((s,c)=>s+c[k],0)/a.length);
const out=[];
for(const r of o){ if(r.phone) continue; const key='d'+r.i+(r.mode==='x'?'x':r.mode); const gs=g[key]; const gm=mean(gs);
 const row={i:r.i,mode:r.mode,label:r.label,ground:hex(gm)};
 for(const s of ['rest','hover','pressed']){ const f=hx(r[s].fillHex); const cs=gs.map(c=>cr(f,c)); row[s]=[r[s].fillHex,cr(f,gm),Math.min(...cs),Math.max(...cs)]; }
 const oc=r.focus.ol.match(/\d+/g).map(Number).slice(0,3); row.focusRing=[r.focus.fv,r.focus.olw,r.focus.olo,hex(oc),cr(oc,gm),Math.min(...gs.map(c=>cr(oc,c)))];
 row.textRest=r.rest.textVsFill; row.textHover=r.hover.textVsFill;
 out.push(row); }
for(const r of out) console.log(JSON.stringify(r));
console.log('--phone');
for(const r of o){ if(!r.phone) continue; if(r.hidden){console.log(r.i,'hidden');continue;} const gm=mean(g['m'+r.i+(r.i===0?'top':'x')]); const gs=g['m'+r.i+(r.i===0?'top':'x')]; console.log(r.i,'G',hex(gm),'rest',r.rest.fillHex,cr(hx(r.rest.fillHex),gm),'after',r.after.fillHex,cr(hx(r.after.fillHex),gm),'min',Math.min(...gs.map(c=>cr(hx(r.after.fillHex),c))),'tr',r.after.tr!=='none','sh',r.after.sh.slice(0,20)); }
