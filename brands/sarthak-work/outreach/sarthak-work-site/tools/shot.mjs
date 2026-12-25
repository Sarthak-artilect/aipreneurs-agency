import { chromium } from '<workspace>/01_Projects/Development-Engine/node_modules/playwright/index.mjs';
import fs from 'node:fs';
const f = fs.readdirSync('dist').find(x=>x.startsWith('rohit'));
const b = await chromium.launch({channel:'chrome'});
for (const [n,w,h,s] of [['desktop',1280,900,'light'],['phone',390,844,'light'],['dark',1280,900,'dark'],['phonedark',390,844,'dark']]) {
  const p = await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:w<500?2:1,colorScheme:s});
  await p.goto('file://'+process.cwd()+'/dist/'+f); await p.waitForTimeout(900);
  fs.mkdirSync('shots',{recursive:true});
  await p.screenshot({path:`shots/${n}.png`,fullPage:true});
  console.log(n, await p.evaluate(()=>[document.documentElement.scrollWidth,innerWidth,document.body.scrollHeight]));
}
await b.close();
