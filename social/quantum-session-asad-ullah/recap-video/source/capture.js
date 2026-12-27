// node capture.js <out.mp4> [audio]
const {chromium}=require('playwright');const path=require('path');const {spawn}=require('child_process');
(async()=>{const [out,music]=process.argv.slice(2);const FPS=30,T=+(process.env.T||25.6),N=Math.round(FPS*T);
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
await p.goto('file://'+path.resolve(__dirname,'recap.html'));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);
const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate',String(FPS),'-i','-','-i',music,
 '-filter_complex',`[1:a]atrim=0:${T},asetpts=PTS-STARTPTS,afade=t=out:st=${T-1.6}:d=1.6[a]`,
 '-map','0:v','-map','[a]','-c:v','libx264','-preset','slow','-crf','16','-pix_fmt','yuv420p','-r',String(FPS),'-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart','-shortest',out],{stdio:['pipe','inherit','inherit']});
for(let f=0;f<N;f++){await p.evaluate(t=>render(t),f/FPS);const buf=await p.screenshot({type:'jpeg',quality:95});
 if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));if(f%150===0)console.log('frame',f);}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();})();
