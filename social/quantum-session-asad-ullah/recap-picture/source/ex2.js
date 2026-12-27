const {chromium}=require('playwright');const path=require('path');
(async()=>{const [src,out,sc]=process.argv.slice(2);const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:+sc});
await p.goto('file://'+path.resolve(src.split('?')[0])+(src.includes('?')?'?'+src.split('?')[1]:''));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(600);
await p.screenshot({path:out,type:'jpeg',quality:95});await b.close()})();
