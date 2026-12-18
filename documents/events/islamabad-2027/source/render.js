const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const s=+process.argv[2]||1;const p=await b.newPage({viewport:{width:1920,height:1080},deviceScaleFactor:s});
await p.goto('file://'+path.resolve(__dirname,'concept.html'));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
const o=await p.evaluate(()=>[...document.querySelectorAll('.c,.o,.intro')].map(e=>[e.className,e.scrollHeight-e.clientHeight,Math.round(e.getBoundingClientRect().bottom)]));console.log(JSON.stringify(o));
await p.screenshot({path:process.argv[3],type:process.argv[3].endsWith('jpg')?'jpeg':'png',quality:process.argv[3].endsWith('jpg')?94:undefined});await b.close();})();
