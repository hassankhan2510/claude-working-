const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:+process.argv[3]});
await p.goto('file://'+path.resolve('pic.html')+(process.argv[4]||''));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(600);
await p.screenshot({path:process.argv[2],type:'jpeg',quality:95});await b.close()})();
