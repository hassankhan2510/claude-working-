// node render.js <html?query> <out.png|out.pdf> [scale]
const {chromium}=require('playwright');const path=require('path');
(async()=>{const [src,out,sc]=process.argv.slice(2);const b=await chromium.launch();
const p=await b.newPage({viewport:{width:1754,height:1240},deviceScaleFactor:+sc||1});
const [f,qs]=src.split('?');await p.goto('file://'+path.resolve(__dirname,f)+(qs?'?'+qs:''));
await p.evaluate(()=>document.fonts.ready);await p.waitForFunction(()=>document.body.dataset.ready==='1',null,{timeout:8000}).catch(()=>{});await p.waitForTimeout(600);
if(out.endsWith('.pdf'))await p.pdf({path:out,width:'1754px',height:'1240px',printBackground:true,pageRanges:'1'});
else await p.screenshot({path:out,type:out.endsWith('.jpg')?'jpeg':'png'});await b.close()})();
