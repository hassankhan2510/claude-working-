import math, os, sys
U=dict(SEAL1='/_blob/124fb0777e05ddd9f4b56e36fe3e31e3', SEAL2='/_blob/3acccda777179a077b41727c5eb80976', NEXW='/_blob/bf84cc89e0d361882531acddceb33358')
COLS=['#2BD96B','#2F8BFF','#8B5CF6','#FF4D6D','#FFA62E']
RGB={c:tuple(int(c[i:i+2],16) for i in (1,3,5)) for c in COLS}
SPECTRUM='linear-gradient(90deg, #2BD96B 0%, #2F8BFF 28%, #8B5CF6 52%, #FF4D6D 76%, #FFA62E 100%)'
SPEC_TXT=f'background: {SPECTRUM}; -webkit-background-clip: text; background-clip: text; color: transparent'
SILVER='background: linear-gradient(180deg, #ffffff 0%, #f3f6f7 40%, #b8c0c4 52%, #f1f4f5 66%, #ffffff 100%); -webkit-background-clip: text; background-clip: text; color: transparent; filter: drop-shadow(0 8px 0 rgba(0,0,0,.45))'
BG=('radial-gradient(1400px 1100px at 15% 18%, rgba(43,217,107,.20) 0%, rgba(43,217,107,0) 70%), '
    'radial-gradient(1300px 1100px at 90% 30%, rgba(139,92,246,.18) 0%, rgba(139,92,246,0) 70%), '
    'radial-gradient(1500px 1200px at 10% 70%, rgba(47,139,255,.14) 0%, rgba(47,139,255,0) 70%), '
    'radial-gradient(1400px 1200px at 95% 85%, rgba(255,77,109,.12) 0%, rgba(255,77,109,0) 70%), '
    'linear-gradient(180deg, #03170D 0%, #031109 55%, #020D07 100%)')
DOTS='<div aria-hidden="true" style="position: absolute; inset: 0; background-image: radial-gradient(rgba(255,255,255,.07) 3px, rgba(255,255,255,0) 3.5px); background-size: 44px 44px"></div>'

BR={'a':'1','b':'12','c':'14','d':'145','e':'15','f':'124','g':'1245','h':'125','i':'24','j':'245','k':'13','l':'123','m':'134','n':'1345',
 'o':'135','p':'1234','q':'12345','r':'1235','s':'234','t':'2345','u':'136','v':'1236','w':'2456','x':'1346','y':'13456','z':'1356',',':'2','.':'256'}
POS={'1':(0,0),'2':(0,1),'3':(0,2),'4':(1,0),'5':(1,1),'6':(1,2)}
def braille(text, width, dot=11, gap=30):
    cells=list(text.lower()); n=len(cells); cw=width/n
    h=gap*2+dot*2+4
    out=[f'<svg role="img" aria-label="Braille: {text}" width="{width}" height="{h}" viewBox="0 0 {width} {h}">']
    for i,ch in enumerate(cells):
        x0=i*cw+cw/2-gap/2
        on=BR.get(ch,'')
        if ch==' ': continue
        col=COLS[(i//3)%5]
        for p,(cx,cy) in POS.items():
            x=x0+cx*gap; y=dot+2+cy*gap
            if p in on: out.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{dot}" fill="{col}"/>')
            else: out.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{dot*0.45:.1f}" fill="rgba(255,255,255,.22)"/>')
    out.append('</svg>'); return ''.join(out)

def rosette(D, core_html):
    d=D*0.5; r=D*0.245; parts=[]
    parts.append(f'<div aria-hidden="true" style="position: absolute; left: {-D*0.1:.0f}px; top: {-D*0.1:.0f}px; width: {D*1.2:.0f}px; height: {D*1.2:.0f}px; border-radius: 50%; background: radial-gradient(circle, rgba(255,255,255,.10) 0%, rgba(255,255,255,0) 65%)"></div>')
    for k,c in enumerate(COLS):
        a=math.radians(-90+72*k); x=D/2+r*math.cos(a)-d/2; y=D/2+r*math.sin(a)-d/2
        R,Gc,B=RGB[c]
        parts.append(f'<div aria-hidden="true" style="position: absolute; left: {x:.0f}px; top: {y:.0f}px; width: {d:.0f}px; height: {d:.0f}px; border-radius: 50%; '
                     f'background: radial-gradient(circle at 50% 50%, rgba({R},{Gc},{B},.30) 0%, rgba({R},{Gc},{B},.62) 62%, rgba({R},{Gc},{B},.95) 100%); mix-blend-mode: screen; '
                     f'box-shadow: 0 0 60px rgba({R},{Gc},{B},.45)"></div>')
    cd=D*0.46
    parts.append(f'<div style="position: absolute; left: {(D-cd)/2:.0f}px; top: {(D-cd)/2:.0f}px; width: {cd:.0f}px; height: {cd:.0f}px; border-radius: 50%; background: radial-gradient(circle at 40% 35%, #0C2A1A 0%, #03120A 70%); box-shadow: 0 0 0 6px rgba(255,255,255,.85), 0 0 0 22px rgba(255,255,255,.08), 0 20px 80px rgba(0,0,0,.6); display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center">{core_html}</div>')
    return f'<div style="position: relative; width: {D}px; height: {D}px; isolation: isolate">' + ''.join(parts) + '</div>'

def icon(paths,size,color='#FFFFFF',sw=1.8):
    return f'<svg aria-hidden="true" width="{size}" height="{size}" viewBox="0 0 24 24" fill="none" stroke="{color}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round" style="flex: none">{paths}</svg>'
I_ACC='<circle cx="16" cy="4" r="1"/><path d="m18 19 1-7-6 1"/><path d="m5 8 3-3 5.5 3-2.36 3.5"/><path d="M4.24 14.5a5 5 0 0 0 6.88 6"/><path d="M13.76 17.5a5 5 0 0 0-6.88-6"/>'
I_PIN='<path d="M20 10c0 4.99-5.53 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.53 20.19 4 14.99 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>'
I_TROPHY='<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>'
I_CHAIR='<path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"/><path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"/><path d="M5 18v2"/><path d="M19 18v2"/>'
I_MUSIC='<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>'
I_CAM='<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>'
CZ=lambda s: f'<svg aria-hidden="true" width="{s}" height="{s}" viewBox="0 0 200 200" style="flex: none"><circle cx="100" cy="100" r="70" fill="none" stroke="#FF2E45" stroke-width="22" stroke-linecap="round" stroke-dasharray="356.5 439.8" transform="rotate(-105 100 100)"/><circle cx="100" cy="100" r="15" fill="#FF2E45"/></svg>'
RL='<div style="flex: 1; height: 4px; background: linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,.6))"></div>'
RR='<div style="flex: 1; height: 4px; background: linear-gradient(90deg, rgba(255,255,255,.6), rgba(255,255,255,0))"></div>'
SPECBAR=f'<div style="height: 8px; border-radius: 4px; background: {SPECTRUM}"></div>'

def logos(scale=1.0):
    s=lambda v:int(v*scale)
    DIV=f'<div style="width: 3px; height: {s(180)}px; background: rgba(255,255,255,.5); flex: none"></div>'
    return f'''<div style="display: flex; align-items: center; justify-content: center; gap: {s(70)}px">
      <div style="display: flex; align-items: center; gap: {s(34)}px">
        <img src="{U['SEAL1']}" alt="NUTECH seal" style="width: {s(230)}px; height: {s(230)}px; border-radius: 50%; background: #fff; padding: 8px; box-sizing: border-box">
        <div style="font-size: {s(42)}px; font-weight: 600; line-height: 1.15; letter-spacing: .02em">NATIONAL UNIVERSITY<br>OF TECHNOLOGY<br><span style="font-size: {s(58)}px; font-weight: 800">NUTECH</span></div>
      </div>
      {DIV}
      <img src="{U['NEXW']}" alt="NexAura" style="height: {s(92)}px">
      {DIV}
      <div style="display: flex; flex-direction: column; align-items: center; gap: 8px">{CZ(s(130))}<div style="font-size: {s(46)}px; font-weight: 600; letter-spacing: .06em; white-space: nowrap">COHORT <span style="color: #FF2E45">ZERO</span></div></div>
    </div>'''

def credits(fs=40, logo=1.0, supported='Office of Student Affairs, NUTECH', grid=False):
    s=lambda v:int(v*logo)
    LBL=f'font-size: {fs}px; font-weight: 700; letter-spacing: .16em; color: #9FD9B4; text-transform: uppercase'
    VDIV='<div style="width: 3px; align-self: stretch; background: linear-gradient(180deg, rgba(255,255,255,0), rgba(255,255,255,.35), rgba(255,255,255,0)); flex: none"></div>'
    col='flex: 1; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 22px'
    if grid: VDIV=''
    wrap='display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 60px; row-gap: 70px' if grid else 'display: flex; align-items: flex-start; gap: 40px'
    return f'''<div style="{wrap}">
      <div style="{col}"><div style="{LBL}">Organised by</div><div style="display: flex; flex-direction: column; align-items: center; gap: 18px"><img src="{U['SEAL2']}" alt="NUTECH Accessibility and Inclusion Society seal" style="width: {s(150)}px; height: {s(150)}px; border-radius: 50%; object-fit: cover; flex: none"><div style="font-size: {int(fs*1.15)}px; font-weight: 700; line-height: 1.25; text-align: center">NUTECH Accessibility<br>&amp; Inclusion Society</div></div></div>
      {VDIV}
      <div style="{col}"><div style="{LBL}">Supported by</div><div style="font-size: {int(fs*1.15)}px; font-weight: 700; line-height: 1.25">{supported}</div></div>
      {VDIV}
      <div style="{col}"><div style="{LBL}">Industry Sponsor</div><img src="{U['NEXW']}" alt="NexAura" style="height: {s(78)}px"></div>
      {VDIV}
      <div style="{col}"><div style="{LBL}">Media Partner &amp; Collaborator</div><div style="display: flex; align-items: center; gap: 16px">{CZ(s(90))}<div style="font-size: {s(50)}px; font-weight: 600; letter-spacing: .05em; white-space: nowrap">COHORT <span style="color: #FF2E45">ZERO</span></div></div></div>
    </div>'''

def page(title, w, h, body):
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,500..900;1,500..900&amp;display=swap" rel="stylesheet">
<style>
body{{margin:0}}
a{{color:#2BD96B}}a:hover{{color:#fff}}
</style>
</helmet>
<div style="width: {w}px; height: {h}px; position: relative; overflow: hidden; background: {BG}; font-family: 'Montserrat', sans-serif; color: #FFFFFF">
  {DOTS}
{body}
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":{w},"height":{h}}}}}'>
class Component extends DCLogic {{
  renderVals() {{
    return {{}};
  }}
}}
</script>
</body>
</html>
'''

# ================= BANNER DROP 2400 x 7200 (4 ft x 12 ft at 50 px/in) =================
W,H=2400,7200
core_b=f'{icon(I_ACC,340,"#FFFFFF",1.6)}'
banner_body=f'''
  <div style="position: absolute; left: 120px; right: 120px; top: 130px">{logos(0.95)}</div>
  <div style="position: absolute; left: {(W-1700)//2}px; top: 520px">{rosette(1700, core_b)}</div>
  <div style="position: absolute; left: 120px; right: 120px; top: 2330px; bottom: 170px; display: flex; flex-direction: column; justify-content: space-between">
    <div style="text-align: center; font-weight: 900; text-transform: uppercase; line-height: 1.0; letter-spacing: -0.01em">
      <div style="font-size: 248px; {SILVER}">Accessibility</div>
      <div style="font-size: 248px; {SILVER}">&amp; Inclusion</div>
      <div style="font-size: 248px"><span style="display: inline-block; {SILVER}">Summit</span>&#160;<span style="display: inline-block; {SPEC_TXT}">2026</span></div>
    </div>
    <div style="text-align: center">
      <div style="font-size: 156px; font-weight: 700; font-style: italic; line-height: 1.15">Access for All,<br><span style="{SPEC_TXT}">Inclusion Always.</span></div>
      <div style="margin-top: 40px; font-size: 86px; font-weight: 500; color: #CFEBDA">Celebrating every ability at NUTECH</div>
    </div>
    <div style="display: flex; flex-direction: column; align-items: center; gap: 20px">{braille('access for all inclusion always', 2160, 15, 38)}<div style="font-size: 40px; font-weight: 600; letter-spacing: .2em; color: #9FD9B4">ACCESS FOR ALL, INCLUSION ALWAYS · IN BRAILLE</div></div>
    <div style="text-align: center">
      <div style="font-size: 540px; font-weight: 900; line-height: .9; letter-spacing: -0.04em; {SPEC_TXT}">16–17</div>
      <div style="margin-top: 10px; font-size: 168px; font-weight: 800; letter-spacing: .1em">DECEMBER 2026</div>
      <div style="margin-top: 34px; display: flex; align-items: center; justify-content: center; gap: 28px; font-size: 112px; font-weight: 700">{icon(I_PIN,124,'#2BD96B',2)}NUTECH, Islamabad</div>
    </div>
    <div style="text-align: center">
      <div style="display: flex; align-items: center; gap: 40px">{RL}<div style="font-size: 64px; font-weight: 700; letter-spacing: .4em; padding-left: .4em; color: #9FD9B4">FEATURING</div>{RR}</div>
      <div style="margin-top: 36px; display: flex; align-items: center; justify-content: center; gap: 36px">{icon(I_TROPHY,190,'#FFC94D',1.8)}<div style="font-size: 142px; font-weight: 800; line-height: 1.05; text-align: left">Impact Innovators<br>Cup 2026</div></div>
      <div style="margin-top: 28px; font-size: 78px; font-weight: 600; color: #CFEBDA">Technology for Accessibility &amp; Health</div>
    </div>
    <div>
      {SPECBAR}
      <div style="margin-top: 60px">{credits(44, 1.2, grid=True)}</div>
    </div>
  </div>
'''
# ================= SUMMIT STANDEE 2880 x 6912 =================
W2,H2=2880,6912
core_s='<div style="font-size: 46px; font-weight: 700; letter-spacing: .24em; padding-left: .24em; color: #9FD9B4">THURSDAY</div><div style="font-size: 300px; font-weight: 900; line-height: .9; letter-spacing: -0.04em">17</div><div style="font-size: 80px; font-weight: 800; letter-spacing: .12em; padding-left: .12em">DEC 2026</div>'
prog=[('Banner Unveiling','by the Office of Student Affairs'),
      ('Documentary Screening','a day in the life of NUTECH students with special abilities'),
      ('Impact Innovators Cup','Top 3 Awards · Technology for Accessibility &amp; Health'),
      ('Sign Language Workshop',''),
      ('Screen Reader Demonstration',''),
      ('Blind Cricket Experience',''),
      ('One-Hand Challenge',''),
      ('Ability Talks','students with special abilities share their journeys'),
      ('Addresses','by the Rector and the Office of Student Affairs'),
      ('Shields &amp; Certificates Ceremony','')]
items=[]
for i,(t,d) in enumerate(prog):
    c=COLS[i%5]
    desc=f'<div style="margin-top: 8px; font-size: 46px; font-weight: 500; line-height: 1.3; color: #BFE3CB">{d}</div>' if d else ''
    items.append(f'<div style="display: flex; align-items: flex-start; gap: 34px"><div style="flex: none; width: 150px; font-size: 92px; font-weight: 900; line-height: 1; letter-spacing: -0.03em; color: {c}">{i+1:02d}</div><div style="padding-top: 8px"><div style="font-size: 66px; font-weight: 800; line-height: 1.12">{t}</div>{desc}</div></div>')
grid=('<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); grid-template-rows: repeat(5, auto); grid-auto-flow: column; column-gap: 90px; row-gap: 50px">'
      + ''.join(items) + '</div>')
outdoor=''.join(f'<div style="display: flex; align-items: center; gap: 26px">{icon(ic,110,c,1.7)}<div style="font-size: 70px; font-weight: 800">{t}</div></div>' for ic,c,t in [(I_CHAIR,'#2BD96B','Musical Chairs'),(I_MUSIC,'#8B5CF6','Jamming Session'),(I_CAM,'#FFA62E','Photo Booth')])
standee_body=f'''
  <div style="position: absolute; left: 120px; right: 120px; top: 130px">{logos(1.0)}</div>
  <div style="position: absolute; left: {(W2-1300)//2}px; top: 500px">{rosette(1300, core_s)}</div>
  <div style="position: absolute; left: 150px; right: 150px; top: 1930px; bottom: 360px; display: flex; flex-direction: column; justify-content: space-between">
    <div style="text-align: center">
      <div style="font-weight: 900; text-transform: uppercase; line-height: 1.0; letter-spacing: -0.01em; font-size: 250px">
        <div style="{SILVER}">Accessibility</div>
        <div style="{SILVER}">&amp; Inclusion</div>
        <div><span style="display: inline-block; {SILVER}">Summit</span>&#160;<span style="display: inline-block; {SPEC_TXT}">2026</span></div>
      </div>
      <div style="margin-top: 40px; font-size: 112px; font-weight: 700; font-style: italic">Access for All, <span style="{SPEC_TXT}">Inclusion Always.</span></div>
      <div style="margin-top: 22px; font-size: 72px; font-weight: 500; color: #CFEBDA">A celebration of every ability</div>
      <div style="margin-top: 34px; display: flex; align-items: center; justify-content: center; gap: 24px; font-size: 66px; font-weight: 700">{icon(I_PIN,90,'#2BD96B',2)}NUTECH (National University of Technology), Islamabad</div>
    </div>
    <div style="display: flex; flex-direction: column; align-items: center; gap: 18px">{braille('access for all inclusion always', 2300, 11, 30)}<div style="font-size: 34px; font-weight: 600; letter-spacing: .2em; color: #9FD9B4">ACCESS FOR ALL, INCLUSION ALWAYS · IN BRAILLE</div></div>
    <div>
      <div style="display: flex; align-items: center; gap: 44px">{RL}<div style="font-size: 64px; font-weight: 800; letter-spacing: .32em; padding-left: .32em">PROGRAMME HIGHLIGHTS</div>{RR}</div>
      <div style="margin-top: 70px">{grid}</div>
    </div>
    <div>
      <div style="display: flex; align-items: center; gap: 44px">{RL}<div style="font-size: 56px; font-weight: 700; letter-spacing: .32em; padding-left: .32em; color: #9FD9B4">OUTDOORS</div>{RR}</div>
      <div style="margin-top: 50px; display: flex; justify-content: space-around; align-items: center">{outdoor}</div>
    </div>
    <div style="text-align: center; font-size: 132px; font-weight: 900; font-style: italic; letter-spacing: -0.01em; line-height: 1.1">
      <span style="color: #2BD96B">Experience it.</span> <span style="color: #5AA2FF">Learn it.</span> <span style="color: #FFA62E">Celebrate it.</span>
    </div>
    <div>
      {SPECBAR}
      <div style="margin-top: 60px">{credits(36, 1.0, 'Office of Student Affairs (OSA), NUTECH')}</div>
    </div>
  </div>
'''
if __name__=='__main__':
    root=sys.argv[1]; os.makedirs(root,exist_ok=True)
    open(os.path.join(root,'Main.dc.html'),'w').write(page('Accessibility &amp; Inclusion Summit 2026 · banner drop',W,H,banner_body))
    open(os.path.join(root,'Summit-Standee.dc.html'),'w').write(page('Accessibility &amp; Inclusion Summit 2026 · standee',W2,H2,standee_body))
    print('ok')
