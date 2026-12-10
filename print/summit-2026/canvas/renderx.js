const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const A='/home/user/claude-working-/print/nutech-impact-cup-2026/source/assets/';
const map={'/_blob/8ec6d27751a5f513aa640a11ac92a06f':A+'nutech-campus.jpg','/_blob/54ef944a1145be6de60d28a494f7648e':A+'nutech-seal.png',
 '/_blob/13ab4aab19c0a91b68fa897e932ea1c1':A+'nutech-ais-seal.jpg','/_blob/f1ac8c11dba56e9df29b67ad5f9ac33f':A+'nexaura-white.svg'};
(async()=>{
  const [src,out,mode]=process.argv.slice(2);
  let h=fs.readFileSync(src,'utf8');
  for(const [k,v] of Object.entries(map)) h=h.split(k).join('file://'+v);
  h=h.replace('<script src="./support.js"></script>','<style>html,body{margin:0;width:2880px;height:6912px;overflow:hidden}</style>');
  const tmp=path.join(__dirname,'tmp_'+path.basename(src)); fs.writeFileSync(tmp,h);
  const b=await chromium.launch(); const p=await b.newPage({viewport:{width:2880,height:6912},deviceScaleFactor:+(process.env.DSF||1)});
  await p.goto('file://'+tmp); await p.evaluate(()=>document.fonts.ready); await p.waitForTimeout(800);
  const info=await p.evaluate(()=>{const col=[...document.querySelectorAll('div')].find(d=>d.style.bottom==='380px');
    const kids=[...col.children].map(c=>{const r=c.getBoundingClientRect();return [Math.round(r.top),Math.round(r.bottom),Math.round(r.left),Math.round(r.right),c.scrollWidth>c.clientWidth+2]});
    return {colH:col.clientHeight,colScroll:col.scrollHeight,kids, fonts:[...document.fonts].filter(f=>f.status==='loaded').length}});
  console.log(JSON.stringify(info));
  if(mode==='pdf'){ await p.pdf({path:out,width:'30in',height:'72in',printBackground:true,pageRanges:'1'}); }
  else await p.screenshot({path:out,fullPage:false});
  await b.close();
})();
