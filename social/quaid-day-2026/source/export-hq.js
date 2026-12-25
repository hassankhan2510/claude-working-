// node export.js <html?query> <out.jpg> [scale]
const {chromium}=require('playwright');const path=require('path');
(async()=>{const [src,out,sc]=process.argv.slice(2);const b=await chromium.launch();
const p=await b.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:+sc||1});
const [f,qs]=src.split('?');await p.goto('file://'+path.resolve(__dirname,f)+(qs?'?'+qs:''));
await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(700);
await p.screenshot({path:out,type:(out.endsWith('.png')?'png':'jpeg'),...(out.endsWith('.png')?{}:{quality:100})});await b.close()})();
