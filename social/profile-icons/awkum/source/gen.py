V={
 'awkum':dict(bg='radial-gradient(circle at 50% 38%,#3A0610 0%,#14070A 48%,#0B0B0F 75%)',mark='',word='#FFFFFF',cz='#BDB5AD',
   tag='<p class="uni" style="color:#A39C95">ABDUL WALI KHAN UNIVERSITY MARDAN</p>'),
 'awkum-core-team':dict(bg='radial-gradient(circle at 50% 30%,#FF2E45 0%,#C8102E 45%,#8E0A20 100%)',mark='filter:brightness(0) invert(1);',word='#FFFFFF',cz='#FFE1E5',
   tag='<p class="pill" style="background:#0B0B0F;color:#fff">CORE TEAM</p>'),
 'awkum-volunteers':dict(bg='linear-gradient(150deg,#E0182F 0%,#8E0A20 45%,#0B0B0F 100%)',mark='filter:brightness(0) invert(1);',word='#FFFFFF',cz='#FFD0D6',
   tag='<p class="pill" style="background:#FFFFFF;color:#C8102E">VOLUNTEERS</p>'),
 'awkum-media-team':dict(bg='radial-gradient(circle at 50% 30%,#FFFFFF 0%,#F6F2EE 60%,#EDE4E0 100%)',mark='',word='#0B0B0F',cz='#5A5560',
   tag='<p class="pill" style="background:#C8102E;color:#fff">MEDIA TEAM</p>'),
}
for k,v in V.items():
    open(k+'.html','w').write(f'''<!DOCTYPE html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@600;700;800;900&display=swap">
<style>*{{margin:0;padding:0;box-sizing:border-box}}
body{{width:1080px;height:1080px;overflow:hidden;background:{v['bg']};font-family:Poppins;display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative}}
.mark{{width:250px;height:250px;{v['mark']}}}
.cz{{font-size:38px;font-weight:700;letter-spacing:.32em;margin:34px 0 0 .32em;color:{v['cz']}}}
.word{{font-size:190px;font-weight:900;line-height:.95;letter-spacing:-.02em;color:{v['word']};margin-top:6px}}
.uni{{font-size:25px;font-weight:600;letter-spacing:.16em;margin-top:26px}}
.pill{{font-size:44px;font-weight:800;letter-spacing:.16em;padding:16px 44px 16px 51px;border-radius:99px;margin-top:30px}}
</style></head><body>
<img class="mark" src="mark-t.png"><p class="cz">COHORT ZERO</p><p class="word">AWKUM</p>{v['tag']}
</body></html>''')
