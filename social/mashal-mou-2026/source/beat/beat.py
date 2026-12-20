import subprocess,os
V='/root/.claude/uploads/f4b7a90d-04d9-58ed-a367-fcde7075d3c0/e79dc713-lv_0_20261213185326.mp4'
A='/root/.claude/uploads/f4b7a90d-04d9-58ed-a367-fcde7075d3c0/c5491ef1-ReelAudio-5036.mp3'
T=25.44; D=0.8                      # smooth dissolve length
bars=[0,5.55,8.15,13.35,18.55,21.15,T]
src=[(0.10,3.95,0),(4.40,6.55,0),(7.00,11.95,0),(12.65,17.30,0),(17.80,20.40,1),None]
durs=[]
for i in range(6):
    s=bars[i]-(D/2 if i>0 else 0); e=bars[i+1]+(D/2 if i<5 else 0); durs.append(round(e-s,3))
f=[]
for i,c in enumerate(src[:5]):
    s,e,lb=c; d=durs[i]; k=d/(e-s)
    z=f"scale=w='trunc(1080*(1+0.035*t/{d})/2)*2':h='trunc(1920*(1+0.035*t/{d})/2)*2':eval=frame,crop=1080:1920"
    pre=f"[0:v]trim={s}:{e},setpts=(PTS-STARTPTS)*{k:.5f},fps=30,format=yuv420p"
    lbf="crop=1080:1440:0:240,split[l1][l2];[l1]scale=1440:1920,crop=1080:1920,boxblur=30:3,eq=brightness=-0.08[lbg];[lbg][l2]overlay=0:240," if lb else ""
    f.append(f"{pre},{lbf}{z},trim=0:{d},setpts=PTS-STARTPTS,settb=1/30[c{i}]")
pd=durs[5]
f.append(f"[1:v]scale=2160:3840,zoompan=z='1+0.05*on/{int(pd*30)}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1080x1920:fps=30,format=yuv420p,trim=0:{pd},setpts=PTS-STARTPTS,settb=1/30[c5]")
cur='c0'
for i in range(1,6):
    off=bars[i]-D/2
    f.append(f"[{cur}][c{i}]xfade=transition=fade:duration={D}:offset={off:.3f}[x{i}]"); cur=f'x{i}'
f.append(f"[{cur}]format=rgba[base]")
ovs=[('header',0.3,T-0.3),('title',0.5,5.05),('occasion',5.9,2.25),('hassan',8.5,4.85),('tayyiba',13.7,4.85),('end',21.5,T-21.5)]
inputs=['-i',V,'-loop','1','-framerate','30','-t',str(pd),'-i','photo_comp.png']
for j,(n,s,d) in enumerate(ovs):
    inputs+=['-loop','1','-framerate','30','-t',f'{d:.3f}','-i',f'red/{n}.png']
    fo=f",fade=t=out:st={d-0.55:.3f}:d=0.55:alpha=1" if n not in('header','end') else ''
    f.append(f"[{j+2}:v]format=rgba,fade=t=in:st=0:d=0.6:alpha=1{fo},setpts=PTS+{s}/TB[o{j}]")
cur='base'
for j,(n,s,d) in enumerate(ovs):
    y='0' if n=='header' else f"'if(lt(t-{s},0.7),40*(1-(t-{s})/0.7),0)'"
    f.append(f"[{cur}][o{j}]overlay=0:{y}:eval=frame:eof_action=pass[v{j}]"); cur=f'v{j}'
f.append(f"[{cur}]fade=t=out:st={T-0.7}:d=0.7,format=yuv420p[vout]")
inputs+=['-i',A]
f.append(f"[{len(ovs)+2}:a]atrim=0:{T},afade=t=in:d=0.15,afade=t=out:st={T-0.8}:d=0.8[aout]")
os.makedirs('beat2',exist_ok=True)
subprocess.run(['ffmpeg','-v','error','-y']+inputs+['-filter_complex',';'.join(f),'-map','[vout]','-map','[aout]','-t',str(T),'-r','30','-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart','beat2/video.mp4'],check=True)
