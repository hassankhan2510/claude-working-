const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:794,height:1123},deviceScaleFactor:2});
await p.goto('file://'+path.resolve(__dirname,'plan.html'));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(600);
await p.screenshot({path:path.resolve(__dirname,'..','Cohort-Zero-AWKUM-Campus-Director-Initial-Plan.png')});
await p.pdf({path:path.resolve(__dirname,'..','Cohort-Zero-AWKUM-Campus-Director-Initial-Plan.pdf'),width:'794px',height:'1123px',printBackground:true,pageRanges:'1'});
await b.close()})();
