// usage: node engine/render.mjs page.html out.mp4 [w h fps]
import { createRequire } from 'module'; const require = createRequire(import.meta.url);
const { chromium } = require('playwright'); import { spawn } from 'child_process'; import path from 'path';
const [,, page, out, W='1080', H='1920', FPS='30'] = process.argv; const w=+W,h=+H,fps=+FPS;
const b = await chromium.launch(); const p = await b.newPage({ viewport:{width:w,height:h}, deviceScaleFactor:1 });
await p.goto('file://'+path.resolve(page)); await p.waitForFunction('window.READY===true');
const dur = await p.evaluate('window.DUR'); const n = Math.round(dur*fps);
const ff = spawn('ffmpeg',['-y','-f','image2pipe','-framerate',String(fps),'-i','-','-c:v','libx264','-crf','17','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-r',String(fps),out],{stdio:['pipe','inherit','inherit']});
for (let i=0;i<n;i++){ await p.evaluate(t=>window.seek(t), i/fps); const buf = await p.screenshot({type:'jpeg',quality:95}); if(!ff.stdin.write(buf)) await new Promise(r=>ff.stdin.once('drain',r)); }
ff.stdin.end(); await new Promise(r=>ff.on('close',r)); await b.close(); console.log('done',n,'frames');
