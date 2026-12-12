// usage: node engine/checklayout.mjs page.html [--step 0.5] [--safe 70,260,940,1480]
import { createRequire } from 'module'; const require = createRequire(import.meta.url);
const { chromium } = require('playwright'); import path from 'path';
const args=process.argv.slice(2); const page=args[0]; const opt=n=>{const i=args.indexOf(n);return i<0?null:args[i+1]};
const step=+(opt('--step')||0.5); const [sx,sy,sw,sh]=(opt('--safe')||'70,260,940,1480').split(',').map(Number);
const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+path.resolve(page)); await p.waitForFunction('window.READY===true');
const dur=await p.evaluate('window.DUR'); let flags=0;
for(let t=0.3;t<dur;t+=step){
  const r=await p.evaluate(tt=>{window.seek(tt);const out=[];const els=[...document.querySelectorAll('body *')].filter(e=>{
    if(e.closest('svg')||e.id==='cap'&&false)return false;
    const own=[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());if(!own)return false;
    let o=1,x=e;while(x&&x!==document.body){const cs=getComputedStyle(x);if(cs.display==='none')return false;o*=+cs.opacity;x=x.parentElement}
    return o>0.85});
    const R=els.map((e,idx)=>{const rg=document.createRange();rg.selectNodeContents(e);const q=rg.getBoundingClientRect();return {el:e,t:e.textContent.trim().slice(0,24),l:q.left,t0:q.top,r:q.right,b:q.bottom}});
    return R.map((q,i)=>({...q,anc:R.map((o,j)=>j!==i&&(q.el.contains(o.el)||o.el.contains(q.el))?j:-1).filter(x=>x>=0),el:undefined}))},t);
  for(const q of r){ if(q.r-q.l<1)continue; if(q.l<sx-2||q.r>sw+2||q.t0<sy-2&&q.t0>0||q.b>sh+2) {flags++;console.log(`t=${t.toFixed(2)} OUTSIDE safe: "${q.t}" [${q.l|0},${q.t0|0},${q.r|0},${q.b|0}]`)} }
  for(let i=0;i<r.length;i++)for(let j=i+1;j<r.length;j++){const A=r[i],B=r[j];if(A.anc.includes(j))continue;const ox=Math.min(A.r,B.r)-Math.max(A.l,B.l),oy=Math.min(A.b,B.b)-Math.max(A.t0,B.t0);if(ox>6&&oy>6){flags++;console.log(`t=${t.toFixed(2)} OVERLAP: "${A.t}" x "${B.t}" (${ox|0}x${oy|0})`)}}
}
console.log(flags?`${flags} flags`:'clean'); await b.close();
