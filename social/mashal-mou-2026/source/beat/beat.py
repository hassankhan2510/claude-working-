import subprocess
V='/root/.claude/uploads/f4b7a90d-04d9-58ed-a367-fcde7075d3c0/e79dc713-lv_0_20261213185326.mp4'
A='/root/.claude/uploads/f4b7a90d-04d9-58ed-a367-fcde7075d3c0/c5491ef1-ReelAudio-5036.mp3'
T=25.44
# (src_start, src_end, target_dur, letterbox)
clips=[(0.10,3.95,5.55,0),(4.40,6.55,2.60,0),(7.00,11.95,5.20,0),(12.65,17.30,5.20,0),(17.80,20.40,2.60,1)]
f=[]
for i,(s,e,d,lb) in enumerate(clips):
    k=d/(e-s)
    z=f"scale=w='trunc(1080*(1+0.06*t/{d})/2)*2':h='trunc(1920*(1+0.06*t/{d})/2)*2':eval=frame,crop=1080:1920"
    pre=f"[0:v]trim={s}:{e},setpts=(PTS-STARTPTS)*{k:.5f},fps=30,format=yuv420p"
    if lb:
        f.append(f"{pre},crop=1080:1440:0:240,split[l1][l2];[l1]scale=1440:1920,crop=1080:1920,boxblur=30:3,eq=brightness=-0.08[lbg];[lbg][l2]overlay=0:240,{z},trim=0:{d},setpts=PTS-STARTPTS[c{i}]")
    else:
        f.append(f"{pre},{z},trim=0:{d},setpts=PTS-STARTPTS[c{i}]")
pd=round(T-sum(c[2] for c in clips),3)
f.append(f"[1:v]scale=2160:3840,zoompan=z='1+0.07*on/{int(pd*30)}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1080x1920:fps=30,format=yuv420p,trim=0:{pd},setpts=PTS-STARTPTS[c5]")
f.append("".join(f"[c{i}]" for i in range(6))+"concat=n=6:v=1:a=0,format=rgba[base]")
# overlays: (input index, start, dur)
ovs=[('header',0.3,T-0.3),('title',0.6,4.95),('occasion',5.75,2.4),('hassan',8.35,5.0),('tayyiba',13.55,5.0),('end',21.35,T-21.35)]
inputs=['-i',V,'-loop','1','-framerate','30','-t',str(pd),'-i','photo_comp.png']
for j,(n,s,d) in enumerate(ovs):
    idx=j+2
    inputs+=['-loop','1','-framerate','30','-t',f'{d:.3f}','-i',f'red/{n}.png']
    fo=f",fade=t=out:st={d-0.4:.3f}:d=0.4:alpha=1" if n!='header' else ''
    f.append(f"[{idx}:v]format=rgba,fade=t=in:st=0:d=0.45:alpha=1{fo},setpts=PTS+{s}/TB[o{j}]")
cur='base'
for j,(n,s,d) in enumerate(ovs):
    y='0' if n=='header' else f"'if(lt(t-{s},0.5),46*(1-(t-{s})/0.5),0)'"
    f.append(f"[{cur}][o{j}]overlay=0:{y}:eval=frame:eof_action=pass[v{j}]")
    cur=f'v{j}'
f.append(f"[{cur}]fade=t=out:st={T-0.5}:d=0.5,format=yuv420p[vout]")
ai=len(ovs)+2
inputs+=['-i',A]
f.append(f"[{ai}:a]atrim=0:{T},afade=t=in:d=0.15,afade=t=out:st={T-0.8}:d=0.8[aout]")
cmd=['ffmpeg','-v','error','-y']+inputs+['-filter_complex',';'.join(f),'-map','[vout]','-map','[aout]','-t',str(T),'-r','30','-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart','beat/video.mp4']
import os;os.makedirs('beat',exist_ok=True)
subprocess.run(cmd,check=True)
