const {chromium}=require('playwright');const path=require('path');
(async()=>{const ts=process.argv.slice(2).map(Number);const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+path.resolve(__dirname,'tiktok40.html'));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);
for(const t of ts){await p.evaluate(t=>render(t),t);await p.screenshot({path:`/tmp/claude-0/s/027790495883/scratchpad/vid/st-${t}.jpg`,type:'jpeg',quality:70});}
await b.close()})();
