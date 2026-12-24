// node capture.js <out.mp4> <music.mp3>
const {chromium}=require('playwright');const path=require('path');const {spawn}=require('child_process');
(async()=>{const [out,music]=process.argv.slice(2);const FPS=30,T=32,N=FPS*T;
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
await p.goto('file://'+path.resolve(__dirname,'teaser.html'));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate',String(FPS),'-i','-','-ss','0','-i',music,
 '-filter_complex',`[1:a]atrim=0:${T},asetpts=PTS-STARTPTS,afade=t=in:d=0.6,afade=t=out:st=${T-2.5}:d=2.5,loudnorm=I=-15:TP=-1.5[a]`,
 '-map','0:v','-map','[a]','-c:v','libx264','-preset','slow','-crf','25','-maxrate','9M','-bufsize','18M','-pix_fmt','yuv420p','-r',String(FPS),'-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart','-shortest',out],{stdio:['pipe','inherit','inherit']});
for(let f=0;f<N;f++){await p.evaluate(([t,f])=>render(t,f),[f/FPS,f]);const buf=await p.screenshot({type:'jpeg',quality:93});
 if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));if(f%150===0)console.log('frame',f);}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();})();
