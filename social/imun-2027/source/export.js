const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const s=+process.argv[2]||1;const p=await b.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:s});
await p.goto('file://'+path.resolve(__dirname,process.argv[4]||'poster.html'));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(600);
await p.screenshot({path:process.argv[3],type:process.argv[3].endsWith('jpg')?'jpeg':'png',...(process.argv[3].endsWith('jpg')?{quality:94}:{})});await b.close();})();
