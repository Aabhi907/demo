// usage: node engine/snap.mjs page.html outdir t1,t2,...
import { createRequire } from 'module'; const require = createRequire(import.meta.url);
const { chromium } = require('playwright'); import path from 'path'; import fs from 'fs';
const [,, page, dir, ts] = process.argv; fs.mkdirSync(dir,{recursive:true});
const b = await chromium.launch(); const p = await b.newPage({ viewport:{width:1080,height:1920} });
await p.goto('file://'+path.resolve(page)); await p.waitForFunction('window.READY===true');
for (const t of ts.split(',')) { await p.evaluate(x=>window.seek(x), +t); await p.screenshot({path:`${dir}/t${t}.png`}); }
await b.close();
