V={
 'peshawar':dict(bg='radial-gradient(circle at 50% 30%,#FF2E45 0%,#C8102E 45%,#8E0A20 100%)',mark='filter:brightness(0) invert(1);',word='#FFFFFF',cz='#FFE1E5',x='#0B0B0F',sub='#FFE1E5'),
 'peshawar-white':dict(bg='radial-gradient(circle at 50% 30%,#FFFFFF 0%,#F6F2EE 60%,#EDE4E0 100%)',mark='',word='#0B0B0F',cz='#5A5560',x='#C8102E',sub='#7A7480'),
 'peshawar-dark':dict(bg='radial-gradient(circle at 50% 38%,#3A0610 0%,#14070A 48%,#0B0B0F 75%)',mark='',word='#FFFFFF',cz='#BDB5AD',x='#FF2E45',sub='#A39C95'),
}
for k,v in V.items():
    open(k+'.html','w').write(f'''<!DOCTYPE html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;600;700;800;900&display=swap">
<style>*{{margin:0;padding:0;box-sizing:border-box}}
body{{width:1080px;height:1080px;overflow:hidden;background:{v['bg']};font-family:Poppins;display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative}}
.mark{{width:230px;height:230px;{v['mark']}}}
.cz{{display:flex;align-items:center;gap:22px;font-size:38px;font-weight:700;letter-spacing:.32em;margin:34px 0 0 .32em;color:{v['cz']}}}
.cz .x{{font-weight:300;font-size:46px;letter-spacing:0;color:{v['x']};margin-left:-.1em}}
.word{{font-size:150px;font-weight:900;line-height:.95;letter-spacing:-.02em;color:{v['word']};margin-top:10px}}
.uni{{font-size:25px;font-weight:600;letter-spacing:.22em;margin-top:26px;color:{v['sub']}}}
</style></head><body>
<img class="mark" src="mark-t.png"><p class="cz">COHORT ZERO</p><p class="word">PESHAWAR</p><p class="uni">KHYBER PAKHTUNKHWA</p>
</body></html>''')
