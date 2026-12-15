const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1080},deviceScaleFactor:1});
for(const k of ['awkum','awkum-core-team','awkum-media-team','awkum-volunteers']){await p.goto('file://'+path.resolve(__dirname,k+'.html'));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
await p.screenshot({path:path.resolve(__dirname,'..','cohort-zero-'+k+'.png')});}
await b.close();})();
