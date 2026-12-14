const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const t of ['dark','red']){for(const [dsf,out] of [[2,'/tmp/claude-0/s/027790495883/scratchpad/cf-'+t+'.png'],[40/9,'/tmp/claude-0/s/027790495883/scratchpad/cf-'+t+'-hi.png']]){
const p=await b.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:dsf});
await p.goto('file://'+__dirname+'/campus-founder-'+t+'.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(600);
await p.screenshot({path:out});await p.close();}}
await b.close();})();
