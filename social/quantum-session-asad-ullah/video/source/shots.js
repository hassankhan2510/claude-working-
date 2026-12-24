const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
await p.goto('file://'+path.resolve(__dirname,'teaser.html'));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
for(const t of process.argv.slice(3).map(Number)){await p.evaluate(t=>render(t),t);await p.screenshot({path:`${process.argv[2]}/f-${t}.jpg`,type:'jpeg',quality:80});}
await b.close()})();
