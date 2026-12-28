// node capture.js <out.mp4> <audio.wav>
const {chromium}=require('playwright');const path=require('path');const {spawn}=require('child_process');
(async()=>{const [out,aud]=process.argv.slice(2);const FPS=30;
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+path.resolve(__dirname,'teaser.html'));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(1200);
const T=await p.evaluate(()=>window.TOTAL);const N=Math.round(FPS*T);
const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate',String(FPS),'-i','-','-i',aud,
 '-filter_complex',`[1:a]atrim=0:${T},asetpts=PTS-STARTPTS[a]`,'-map','0:v','-map','[a]','-c:v','libx264','-preset','slow','-crf','16','-pix_fmt','yuv420p','-r',String(FPS),'-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart','-shortest',out],{stdio:['pipe','inherit','inherit']});
for(let f=0;f<N;f++){await p.evaluate(async t=>await render(t),f/FPS);const buf=await p.screenshot({type:'jpeg',quality:94});
 if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));if(f%300===0)console.log('frame',f,'/',N);}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();console.log('done',T);})();
