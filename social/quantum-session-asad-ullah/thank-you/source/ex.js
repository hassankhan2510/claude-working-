const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1600,height:1100},deviceScaleFactor:+process.argv[3]});
await p.goto('file://'+path.resolve('ty.html'));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
const h=await p.evaluate(()=>{const r=document.querySelector('.shot').getBoundingClientRect();return Math.ceil(r.bottom+130)});
await p.setViewportSize({width:1600,height:h});await p.evaluate(h=>document.body.style.height=h+'px',h);
await p.screenshot({path:process.argv[2],type:'jpeg',quality:95});await b.close()})();
