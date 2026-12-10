// vector PDF at exact print size: content scaled with CSS zoom so text/shapes stay vector
const { chromium } = require('playwright'); const fs=require('fs'), path=require('path');
const A='/home/user/claude-working-/print/nutech-impact-cup-2026/source/assets/';
const map={'/_blob/8ec6d27751a5f513aa640a11ac92a06f':'nutech-campus.jpg','/_blob/54ef944a1145be6de60d28a494f7648e':'nutech-seal.png','/_blob/13ab4aab19c0a91b68fa897e932ea1c1':'nutech-ais-seal.jpg','/_blob/f1ac8c11dba56e9df29b67ad5f9ac33f':'nexaura-white.svg',
 '/_blob/124fb0777e05ddd9f4b56e36fe3e31e3':'nutech-seal.png','/_blob/3acccda777179a077b41727c5eb80976':'nutech-ais-seal.jpg','/_blob/bf84cc89e0d361882531acddceb33358':'nexaura-white.svg','/_blob/388711abe9001a4a44cda75ac1b4bae5':'nutech-campus.jpg'};
(async()=>{
  const [src,out,W,H,inW,inH]=process.argv.slice(2); const zoom=(+inW*96)/(+W);
  let h=fs.readFileSync(src,'utf8'); for(const [k,v] of Object.entries(map)) h=h.split(k).join('file://'+A+v);
  h=h.replace('<script src="./support.js"></script>',`<style>@page{size:${inW}in ${inH}in;margin:0}html,body{margin:0;overflow:hidden}body{zoom:${zoom}}</style>`);
  const tmp=path.join(__dirname,'v_'+path.basename(src)); fs.writeFileSync(tmp,h);
  const b=await chromium.launch(); const p=await b.newPage({viewport:{width:+W,height:+H}});
  await p.goto('file://'+tmp); await p.evaluate(()=>document.fonts.ready); await p.waitForTimeout(800);
  await p.pdf({path:out,width:inW+'in',height:inH+'in',printBackground:true,pageRanges:'1',preferCSSPageSize:true});
  await b.close();
})();
