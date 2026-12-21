const {chromium}=require('playwright');const path=require('path');
(async()=>{const [src,out]=process.argv.slice(2);const b=await chromium.launch();const p=await b.newPage({viewport:{width:794,height:1123},deviceScaleFactor:2});
await p.goto('file://'+path.resolve(__dirname,src));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
if(out.endsWith('.pdf'))await p.pdf({path:out,format:'A4',printBackground:true,pageRanges:'1'});else await p.screenshot({path:out});await b.close()})();
