import { chromium } from 'playwright';
import sharp from 'sharp';
const b = await chromium.launch({ channel:'chrome' }).catch(()=>chromium.launch());
const lum = async (buf)=>{const {data,info}=await sharp(buf).removeAlpha().raw().toBuffer({resolveWithObject:true});const v=[];for(let i=0;i<data.length;i+=3)v.push((.2126*data[i]+.7152*data[i+1]+.0722*data[i+2])/255);v.sort((a,b)=>a-b);return {L:+(v.reduce((a,c)=>a+c,0)/v.length).toFixed(3),p95:+v[Math.floor(v.length*.95)].toFixed(3),w:info.width,h:info.height}};
for (const [w,h,phone] of [[1440,900,0],[390,844,1]]) {
  const c=await b.newContext({viewport:{width:w,height:h},hasTouch:!!phone}); const p=await c.newPage();
  await p.goto('http://localhost:4380/?probe=1',{waitUntil:'load'}); await p.waitForTimeout(2500);
  const r=await p.evaluate(()=>{const R=s=>[...document.querySelectorAll(s)].map(e=>{const r=e.getBoundingClientRect();return [Math.round(r.width),Math.round(r.height)]});
   const fs=s=>{const e=document.querySelector(s);return e?getComputedStyle(e).fontSize:null};
   return {w2arch:R('.w2-arch'),w1arch:R('.w1-arch'),dome:R('.w3-dome'),mini:R('.mini-arch').slice(0,3),miniHit:(()=>{const e=document.querySelector('.mini-arch');const s=getComputedStyle(e);return [s.width,s.height,s.padding]})(),frames:R('.arcade img, [class*=arcade] img').slice(0,7),h1:fs('.doors-h1'),body:fs('.t-body'),logos:R('.trust img').slice(0,8),burger:R('.site-header button').slice(0,3),links:[...document.querySelectorAll('.door')].map(a=>a.href)}});
  console.log(w,JSON.stringify(r));
  await c.close();
}
const c=await b.newContext({viewport:{width:1440,height:900}});const p=await c.newPage();
await p.goto('http://localhost:4380/?probe=1',{waitUntil:'load'});await p.waitForTimeout(2000);
await p.evaluate(()=>window.__doors?.freeze?.(1));
// arcade frames on screen
await p.evaluate(()=>{const e=document.querySelector('#projects');});
const imgs=await p.$$('#projects img');
console.log('project imgs',imgs.length);
for(const [i,im] of imgs.entries()){ if(i>5)break; await im.scrollIntoViewIfNeeded(); await p.waitForTimeout(700); const bb=await im.boundingBox(); if(!bb||bb.x>1200)continue; const box={x:Math.max(0,bb.x),y:Math.max(0,bb.y),width:Math.min(bb.width,1440-Math.max(0,bb.x)),height:Math.min(bb.height,900-Math.max(0,bb.y))}; const s=await p.screenshot({clip:box}); console.log(i,await im.getAttribute('src'),Math.round(bb.width),Math.round(bb.height),JSON.stringify(await lum(s)));}
await c.close();await b.close();
