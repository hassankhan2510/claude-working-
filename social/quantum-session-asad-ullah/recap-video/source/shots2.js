const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
await p.goto('file://'+path.resolve(__dirname,'recap2.html'));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);
for(const t of process.argv.slice(3)){await p.evaluate(t=>render(t),+t);await p.screenshot({path:process.argv[2]+'/s-'+t+'.jpg',type:'jpeg',quality:80})}await b.close()})();
