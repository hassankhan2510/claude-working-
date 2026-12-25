const {chromium}=require('playwright');const path=require('path');
(async()=>{const ts=process.argv.slice(2).map(Number);const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+path.resolve(__dirname,'video.html'));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
for(const t of ts){await p.evaluate(t=>render(t,0),t);await p.screenshot({path:`/tmp/claude-0/s/027790495883/scratchpad/qv/s-${t}.jpg`,type:'jpeg',quality:80});}
await b.close()})();
