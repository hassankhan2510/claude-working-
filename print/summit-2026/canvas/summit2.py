import math, os, sys
U=dict(SEAL1='/_blob/124fb0777e05ddd9f4b56e36fe3e31e3', SEAL2='/_blob/3acccda777179a077b41727c5eb80976',
       NEXW='/_blob/bf84cc89e0d361882531acddceb33358', PHOTO='/_blob/388711abe9001a4a44cda75ac1b4bae5')
G='#3DFF6E'; GD='#16C752'
SILVER='background: linear-gradient(180deg, #ffffff 0%, #f4f6f7 42%, #aeb6ba 55%, #eef1f2 70%, #ffffff 100%); -webkit-background-clip: text; background-clip: text; color: transparent; filter: drop-shadow(0 8px 10px rgba(0,0,0,.55))'
GREEN='background: linear-gradient(180deg, #E8FF7A 0%, #6BF03C 50%, #1FB83F 100%); -webkit-background-clip: text; background-clip: text; color: transparent; filter: drop-shadow(0 0 24px rgba(90,255,80,.35)) drop-shadow(0 8px 10px rgba(0,0,0,.5))'
ACC='color: #6BFF4A'
BG='radial-gradient(1800px 1200px at 20% 40%, #0B4425 0%, rgba(11,68,37,0) 70%), linear-gradient(180deg, #03160C 0%, #021209 100%)'

def icon(paths,size,color='#FFFFFF',sw=1.8,extra=''):
    return f'<svg aria-hidden="true" width="{size}" height="{size}" viewBox="0 0 24 24" fill="none" stroke="{color}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round" style="flex: none{extra}">{paths}</svg>'
I_WHEEL='<circle cx="9" cy="3.5" r="1.7"/><path d="M9 6.5v6.5h5.5l3 6.5"/><path d="M9 9.5h4.5"/><path d="M6.8 10.6a5.6 5.6 0 1 0 7.6 7.4"/>'
I_CANE='<circle cx="10.5" cy="3.3" r="1.7"/><path d="M10.5 6.2 9.2 12.5l2.3 3.2V22"/><path d="M9.2 12.5 7 22"/><path d="M10.3 7.6l3.4 3.2"/><path d="M13.7 10.8 18.5 22"/>'
I_EAR='<path d="M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0"/><path d="M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4"/><path d="M20 3.5a6 6 0 0 1 1.5 4"/><path d="M18 5.5a3.5 3.5 0 0 1 .9 2.3"/>'
I_BRAIN='<path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/><path d="M12 5v13"/>'
I_CAL='<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/>'
I_PIN='<path d="M20 10c0 4.99-5.53 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.53 20.19 4 14.99 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>'
I_FLAG='<path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.33 2q2 0 3.67-.67a1 1 0 0 1 1.4.92v9.73a1 1 0 0 1-.6.92A9 9 0 0 1 16 16c-2.33 0-4.33-2-7.33-2A6 6 0 0 0 4 15"/>'
I_FILM='<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18"/><path d="M3 7.5h4"/><path d="M3 12h18"/><path d="M3 16.5h4"/><path d="M17 3v18"/><path d="M17 7.5h4"/><path d="M17 16.5h4"/>'
I_TROPHY='<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>'
I_HAND='<path d="M18 11V6a2 2 0 0 0-4 0"/><path d="M14 10V4a2 2 0 0 0-4 0v2"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>'
I_SPEAK='<path d="M11 4.7a.7.7 0 0 0-1.2-.5L6.4 7.6A1.4 1.4 0 0 1 5.4 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.4a1.4 1.4 0 0 1 1 .4l3.4 3.4a.7.7 0 0 0 1.2-.5z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.4 18.4a9 9 0 0 0 0-12.7"/>'
I_BALL='<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6c3 3 3 9.8 0 12.8"/><path d="M18.4 5.6c-3 3-3 9.8 0 12.8"/>'
I_ONE='<path d="M18 11V6a2 2 0 0 0-4 0v5"/><path d="M14 10V4a2 2 0 0 0-4 0v6"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/><path d="M2 2l4 4"/>'
I_MIC='<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><path d="M12 19v3"/>'
I_SHIELD='<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>'
I_CHAIR='<path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"/><path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"/><path d="M5 18v2"/><path d="M19 18v2"/>'
I_MUSIC='<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>'
I_CAM='<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>'
CZ=lambda s: f'<svg aria-hidden="true" width="{s}" height="{s}" viewBox="0 0 200 200" style="flex: none"><circle cx="100" cy="100" r="70" fill="none" stroke="#FF2E45" stroke-width="22" stroke-linecap="round" stroke-dasharray="356.5 439.8" transform="rotate(-105 100 100)"/><circle cx="100" cy="100" r="15" fill="#FF2E45"/></svg>'
CZTXT=lambda fs: f'<div style="font-size: {fs}px; font-weight: 700; letter-spacing: .08em; white-space: nowrap">COHORT <span style="color: #FF2E45">ZERO</span></div>'

def gold_trophy(size):
    gold=('<linearGradient id="gH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7a4d06"/><stop offset=".22" stop-color="#FFE7A0"/><stop offset=".42" stop-color="#E0A126"/><stop offset=".6" stop-color="#FFF4C8"/><stop offset=".8" stop-color="#A86C10"/><stop offset="1" stop-color="#F4C65A"/></linearGradient>'
          '<radialGradient id="spark"><stop offset="0" stop-color="#FFF6D6" stop-opacity=".9"/><stop offset=".3" stop-color="#FFD35A" stop-opacity=".4"/><stop offset="1" stop-color="#FFB020" stop-opacity="0"/></radialGradient>')
    leaves=[]
    for side in (-1,1):
        for k in range(9):
            t=math.radians(200-k*15); cx=500-side*400*math.cos(t); cy=560+400*math.sin(t)
            ang=math.degrees(t)+90; rot=(-ang if side==1 else ang)+40*side
            leaves.append(f'<ellipse cx="{cx:.0f}" cy="{cy:.0f}" rx="58" ry="22" transform="rotate({rot:.0f} {cx:.0f} {cy:.0f})" fill="url(#gH)"/>')
    return (f'<svg aria-hidden="true" width="{size}" height="{size}" viewBox="0 0 1000 1000" style="flex: none; overflow: visible"><defs>{gold}</defs>'
     '<circle cx="520" cy="190" r="300" fill="url(#spark)"/>' + ''.join(leaves) +
     '<path d="M 330 260 C 190 255, 200 470, 400 500" fill="none" stroke="url(#gH)" stroke-width="34" stroke-linecap="round"/>'
     '<path d="M 670 260 C 810 255, 800 470, 600 500" fill="none" stroke="url(#gH)" stroke-width="34" stroke-linecap="round"/>'
     '<path d="M 300 220 L 700 220 C 700 440, 620 590, 535 630 L 535 680 L 465 680 L 465 630 C 380 590, 300 440, 300 220 Z" fill="url(#gH)"/>'
     '<path d="M 360 260 C 360 420, 400 520, 460 580" fill="none" stroke="#FFF8DC" stroke-width="18" stroke-linecap="round" opacity=".55"/>'
     '<ellipse cx="500" cy="220" rx="202" ry="32" fill="url(#gH)"/><ellipse cx="500" cy="220" rx="180" ry="22" fill="#5a3a06"/>'
     '<ellipse cx="500" cy="690" rx="90" ry="20" fill="url(#gH)"/><path d="M 400 700 L 600 700 L 650 800 L 350 800 Z" fill="url(#gH)"/>'
     '<rect x="320" y="800" width="360" height="90" rx="10" fill="#1a1205"/><rect x="320" y="820" width="360" height="14" fill="url(#gH)"/></svg>')

def ribbons(w,h,bands):
    out=[f'<svg aria-hidden="true" width="{w}" height="{h}" viewBox="0 0 {w} {h}" style="position: absolute; left: 0; top: 0">'
         '<defs><filter id="rb" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="14"/></filter>'
         '<filter id="rs" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="3"/></filter>'
         '<linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2BEA66" stop-opacity=".85"/><stop offset=".5" stop-color="#0E8F3C" stop-opacity=".55"/><stop offset="1" stop-color="#06401C" stop-opacity="0"/></linearGradient>'
         '<linearGradient id="rg2" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2BEA66" stop-opacity=".85"/><stop offset=".5" stop-color="#0E8F3C" stop-opacity=".5"/><stop offset="1" stop-color="#06401C" stop-opacity="0"/></linearGradient></defs>']
    for fill_d, edge_d, grad in bands:
        out.append(f'<path d="{fill_d}" fill="url(#{grad})" filter="url(#rb)"/>')
        out.append(f'<path d="{edge_d}" fill="none" stroke="#7DFFA0" stroke-width="10" opacity=".55" filter="url(#rs)"/>')
        out.append(f'<path d="{edge_d}" fill="none" stroke="#D9FFE4" stroke-width="3" opacity=".85"/>')
    out.append('</svg>'); return ''.join(out)

def page(title,w,h,body):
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
a{{color:#6BFF4A}}a:hover{{color:#fff}}
</style>
</helmet>
<div style="width: {w}px; height: {h}px; position: relative; overflow: hidden; background: {BG}; font-family: 'Montserrat', sans-serif; color: #FFFFFF">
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
RL='<div style="flex: 1; height: 5px; background: linear-gradient(90deg, rgba(61,255,110,0), #3DFF6E)"></div>'
RR='<div style="flex: 1; height: 5px; background: linear-gradient(90deg, #3DFF6E, rgba(61,255,110,0))"></div>'
WL='<div style="flex: 1; height: 3px; background: linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,.7))"></div>'
WR='<div style="flex: 1; height: 3px; background: linear-gradient(90deg, rgba(255,255,255,.7), rgba(255,255,255,0))"></div>'
VD=lambda h,o=.6: f'<div style="width: 5px; height: {h}px; background: rgba(255,255,255,{o}); flex: none"></div>'
seal=lambda src,s,alt,white=False: f'<img src="{src}" alt="{alt}" style="width: {s}px; height: {s}px; border-radius: 50%; object-fit: cover; flex: none;{" background: #fff; padding: 6px; box-sizing: border-box;" if white else ""} box-shadow: 0 6px 24px rgba(0,0,0,.5)">'

def top_logos(s, gap):
    return f'''<div style="display: flex; align-items: center; gap: {gap}px">
      {seal(U['SEAL1'],s,'NUTECH seal',True)}{VD(int(s*.75))}{seal(U['SEAL2'],s,'NUTECH Accessibility and Inclusion Society seal')}{VD(int(s*.75))}
      <img src="{U['NEXW']}" alt="NexAura" style="height: {int(s*.36)}px">{VD(int(s*.75))}
      <div style="display: flex; flex-direction: column; align-items: center; gap: 6px">{CZ(int(s*.58))}{CZTXT(int(s*.2))}</div>
    </div>'''

def a11y_icons(sz, gap, color='rgba(140,255,190,.75)'):
    parts=[]
    for i,p in enumerate([I_WHEEL,I_CANE,I_EAR,I_BRAIN]):
        if i: parts.append(f'<div style="width: 4px; height: {int(sz*.8)}px; background: rgba(140,255,190,.35); flex: none"></div>')
        parts.append(icon(p,sz,color,1.6))
    return f'<div style="display: flex; align-items: center; gap: {gap}px">{"".join(parts)}</div>'

def credits(fs, lab, logo, vdh, osa='Office of Student<br>Affairs, NUTECH'):
    L=f'font-size: {lab}px; font-weight: 600; color: #DDEFE3; white-space: nowrap'
    col='display: flex; flex-direction: column; align-items: center; gap: 22px'
    T=f'font-size: {fs}px; font-weight: 600; line-height: 1.25; white-space: nowrap'
    return f'''<div style="display: flex; align-items: center; justify-content: space-between; gap: 36px">
      <div style="{col}"><div style="{L}">Organised by</div><div style="display: flex; align-items: center; gap: 22px">{seal(U['SEAL2'],logo,'NUTECH Accessibility and Inclusion Society seal')}<div style="{T}">NUTECH Accessibility &amp;<br>Inclusion Society</div></div></div>
      {VD(vdh,.45)}
      <div style="{col}"><div style="{L}">Supported by</div><div style="display: flex; align-items: center; gap: 22px">{seal(U['SEAL1'],logo,'NUTECH seal',True)}<div style="{T}">{osa}</div></div></div>
      {VD(vdh,.45)}
      <div style="{col}"><div style="{L}">Industry Sponsor</div><img src="{U['NEXW']}" alt="NexAura" style="height: {int(logo*.52)}px"></div>
      {VD(vdh,.45)}
      <div style="{col}"><div style="{L}">Media Partner &amp; Collaborator</div><div style="display: flex; flex-direction: column; align-items: center; gap: 4px">{CZ(int(logo*.62))}{CZTXT(int(fs*.92))}</div></div>
    </div>'''

# ======================= LANDSCAPE BANNER 5760 x 2160 (16 ft x 6 ft) =======================
BW,BH=5760,2160
bands_b=[
 ('M 0 0 L 1100 0 C 700 120, 250 420, 0 900 Z','M 1100 0 C 700 120, 250 420, 0 900','rg'),
 ('M 2700 0 L 3350 0 C 3900 360, 4800 470, 5760 330 L 5760 470 C 4700 640, 3700 520, 2700 0 Z','M 3350 0 C 3900 360, 4800 470, 5760 330','rg2'),
 ('M 0 1880 C 700 1640, 1700 1660, 3150 1730 L 3150 1790 C 1700 1740, 700 1730, 0 1980 Z','M 0 1880 C 700 1640, 1700 1660, 3150 1730','rg'),
 ('M 2950 2160 C 3700 1960, 4700 2120, 5760 1880 L 5760 2160 Z','M 2950 2160 C 3700 1960, 4700 2120, 5760 1880','rg2'),
]
banner=f'''
  <img src="{U['PHOTO']}" alt="NUTECH campus, Islamabad" style="position: absolute; left: 2900px; top: 230px; width: 2860px; height: 1553px; object-fit: cover; filter: saturate(1.12) contrast(1.04); -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 22%), linear-gradient(180deg, transparent 0%, #000 22%, #000 78%, transparent 100%); -webkit-mask-composite: source-in; mask-image: linear-gradient(90deg, transparent 0%, #000 22%), linear-gradient(180deg, transparent 0%, #000 22%, #000 78%, transparent 100%); mask-composite: intersect">
  {ribbons(BW,BH,bands_b)}

  <div style="position: absolute; left: 470px; top: 110px">{top_logos(330, 70)}</div>
  <div style="position: absolute; right: 150px; top: 95px">{a11y_icons(230, 60)}</div>

  <div style="position: absolute; left: 200px; top: 500px; width: 3000px; text-align: center">
    <div style="font-size: 238px; font-weight: 700; line-height: 1.04; letter-spacing: -0.015em">
      <div><span style="display: inline-block; {SILVER}">Accessibility &amp;</span></div>
      <div><span style="display: inline-block; {SILVER}">Inclusion Summit</span> <span style="display: inline-block; font-weight: 800; {GREEN}">2026</span></div>
    </div>
    <div style="margin-top: 50px; display: flex; align-items: center; gap: 50px">{RL}<div style="font-size: 116px; font-weight: 700; white-space: nowrap">Access for All, <span style="{ACC}; font-style: italic">Inclusion Always.</span></div>{RR}</div>
    <div style="margin-top: 34px; display: flex; align-items: center; gap: 50px; padding: 0 260px">{WL}<div style="font-size: 80px; font-weight: 500; font-style: italic; letter-spacing: .1em; white-space: nowrap">Celebrating every ability at NUTECH</div>{WR}</div>
    <div style="margin-top: 60px; display: flex; align-items: center; justify-content: center; gap: 110px">
      <div style="display: flex; align-items: center; gap: 56px">{icon(I_CAL,210,G,2,'; filter: drop-shadow(0 0 16px rgba(61,255,110,.5))')}<div style="text-align: left; font-size: 96px; font-weight: 700; line-height: 1.15">16–17<br>December 2026</div></div>
      {VD(230,.7)}
      <div style="display: flex; align-items: center; gap: 56px">{icon(I_PIN,210,G,2,'; filter: drop-shadow(0 0 16px rgba(61,255,110,.5))')}<div style="text-align: left; font-size: 96px; font-weight: 700; line-height: 1.15">NUTECH,<br>Islamabad</div></div>
    </div>
  </div>

  <div style="position: absolute; left: 300px; width: 2700px; top: 1830px">{credits(46, 42, 120, 200)}</div>

  <div style="position: absolute; left: 3120px; right: 140px; top: 1520px; height: 500px; border-radius: 70px; padding: 6px; box-sizing: border-box; background: linear-gradient(120deg, #3DFF6E, rgba(61,255,110,.15) 40%, rgba(61,255,110,.15) 60%, #3DFF6E); box-shadow: 0 0 50px rgba(61,255,110,.35)">
    <div style="height: 100%; border-radius: 64px; background: linear-gradient(90deg, rgba(3,22,12,.96), rgba(5,40,22,.94)); display: flex; align-items: center">
      <div style="position: relative; width: 540px; height: 100%; flex: none"><div style="position: absolute; left: -10px; top: -170px">{gold_trophy(580)}</div></div>
      <div style="flex: 1; text-align: center; padding-right: 60px">
        <div style="display: flex; align-items: center; gap: 40px; padding: 0 150px">{RL}<div style="font-size: 86px; font-weight: 700; {ACC}">Featuring</div>{RR}</div>
        <div style="margin-top: 18px; font-size: 104px; font-weight: 800; line-height: 1.05; white-space: nowrap">Impact Innovators Cup 2026</div>
        <div style="margin-top: 22px; font-size: 76px; font-weight: 500; font-style: italic; color: #E4F3E8">Technology for Accessibility &amp; Health</div>
      </div>
    </div>
  </div>
'''

# ======================= SUMMIT STANDEE 2880 x 6912 =======================
SW,SH=2880,6912
bands_s=[
 ('M 0 0 L 900 0 C 550 140, 220 420, 0 820 Z','M 900 0 C 550 140, 220 420, 0 820','rg'),
 ('M 1700 0 L 2880 0 L 2880 700 C 2600 380, 2200 120, 1700 0 Z','M 1700 0 C 2200 120, 2600 380, 2880 700','rg2'),
 ('M 0 2380 C 900 2160, 1900 2420, 2880 2160 L 2880 2240 C 1900 2490, 900 2240, 0 2470 Z','M 0 2380 C 900 2160, 1900 2420, 2880 2160','rg'),
 ('M 0 6912 L 0 6790 C 900 6660, 1900 6880, 2880 6720 L 2880 6912 Z','M 0 6790 C 900 6660, 1900 6880, 2880 6720','rg2'),
]
prog=[(I_FLAG,'Banner Unveiling','by the Office of Student Affairs'),
      (I_FILM,'Documentary Screening','a day in the life of NUTECH students with special abilities'),
      (I_TROPHY,'Impact Innovators Cup','Top 3 Awards · Technology for Accessibility &amp; Health'),
      (I_HAND,'Sign Language Workshop',''),
      (I_SPEAK,'Screen Reader Demonstration',''),
      (I_BALL,'Blind Cricket Experience',''),
      (I_ONE,'One-Hand Challenge',''),
      (I_MIC,'Ability Talks','students with special abilities share their journeys'),
      (I_MIC,'Addresses','by the Rector and the Office of Student Affairs'),
      (I_SHIELD,'Shields &amp; Certificates Ceremony','')]
prog[8]=(I_SPEAK if False else '<path d="M12 2v20"/><path d="M5 7h14"/><path d="M7 7l-3 7a3 3 0 0 0 6 0z"/><path d="M17 7l-3 7a3 3 0 0 0 6 0z"/>','Addresses','by the Rector and the Office of Student Affairs') if False else prog[8]
items=[]
for ic,t,d in prog:
    desc=f'<div style="margin-top: 6px; font-size: 44px; font-weight: 500; line-height: 1.3; color: #C9E6D2">{d}</div>' if d else ''
    items.append(f'<div style="display: flex; align-items: flex-start; gap: 34px">{icon(ic,100,G,1.8,"; filter: drop-shadow(0 0 12px rgba(61,255,110,.45))")}<div style="padding-top: 14px"><div style="font-size: 62px; font-weight: 700; line-height: 1.12">{t}</div>{desc}</div></div>')
grid='<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); grid-template-rows: repeat(5, auto); grid-auto-flow: column; column-gap: 80px; row-gap: 46px">'+''.join(items)+'</div>'
outdoor=''.join(f'<div style="display: flex; align-items: center; gap: 28px">{icon(ic,120,G,1.7,"; filter: drop-shadow(0 0 12px rgba(61,255,110,.45))")}<div style="font-size: 72px; font-weight: 700">{t}</div></div>' for ic,t in [(I_CHAIR,'Musical Chairs'),(I_MUSIC,'Jamming Session'),(I_CAM,'Photo Booth')])
standee=f'''
  <img src="{U['PHOTO']}" alt="NUTECH campus, Islamabad" style="position: absolute; left: -400px; top: 560px; width: 3680px; height: 1998px; object-fit: cover; filter: saturate(1.12) contrast(1.04) brightness(.9); -webkit-mask-image: linear-gradient(180deg, transparent 0%, #000 22%, #000 62%, transparent 92%); mask-image: linear-gradient(180deg, transparent 0%, #000 22%, #000 62%, transparent 92%)">
  {ribbons(SW,SH,bands_s)}
  <div style="position: absolute; left: 0; right: 0; top: 130px; display: flex; justify-content: center">{top_logos(260, 54)}</div>
  <div style="position: absolute; left: 0; right: 0; top: 520px; display: flex; justify-content: center">{a11y_icons(170, 56)}</div>

  <div style="position: absolute; left: 150px; right: 150px; top: 2140px; bottom: 380px; display: flex; flex-direction: column; justify-content: space-between">
    <div style="text-align: center">
      <div style="font-size: 270px; font-weight: 700; line-height: 1.04; letter-spacing: -0.015em">
        <div><span style="display: inline-block; {SILVER}">Accessibility &amp;</span></div>
        <div><span style="display: inline-block; {SILVER}">Inclusion</span></div>
        <div><span style="display: inline-block; {SILVER}">Summit</span> <span style="display: inline-block; font-weight: 800; {GREEN}">2026</span></div>
      </div>
      <div style="margin-top: 44px; display: flex; align-items: center; gap: 40px">{RL}<div style="font-size: 112px; font-weight: 700; white-space: nowrap">Access for All, <span style="{ACC}; font-style: italic">Inclusion Always.</span></div>{RR}</div>
      <div style="margin-top: 28px; display: flex; align-items: center; gap: 40px; padding: 0 200px">{WL}<div style="font-size: 76px; font-weight: 500; font-style: italic; letter-spacing: .08em; white-space: nowrap">A celebration of every ability</div>{WR}</div>
    </div>
    <div style="display: flex; align-items: center; justify-content: center; gap: 80px">
      <div style="display: flex; align-items: center; gap: 44px">{icon(I_CAL,190,G,2,'; filter: drop-shadow(0 0 16px rgba(61,255,110,.5))')}<div style="font-size: 88px; font-weight: 700; line-height: 1.15">Thursday,<br>17 December 2026</div></div>
      {VD(220,.7)}
      <div style="display: flex; align-items: center; gap: 44px">{icon(I_PIN,190,G,2,'; filter: drop-shadow(0 0 16px rgba(61,255,110,.5))')}<div style="font-size: 88px; font-weight: 700; line-height: 1.15">NUTECH,<br>Islamabad</div></div>
    </div>
    <div>
      <div style="display: flex; align-items: center; gap: 44px">{RL}<div style="font-size: 92px; font-weight: 700; {ACC}; white-space: nowrap">Programme Highlights</div>{RR}</div>
      <div style="margin-top: 70px">{grid}</div>
    </div>
    <div>
      <div style="display: flex; align-items: center; gap: 44px; padding: 0 300px">{WL}<div style="font-size: 64px; font-weight: 600; font-style: italic; letter-spacing: .1em; white-space: nowrap">Outdoor Activities</div>{WR}</div>
      <div style="margin-top: 50px; display: flex; justify-content: space-around; align-items: center">{outdoor}</div>
    </div>
    <div style="text-align: center; font-size: 124px; font-weight: 800; font-style: italic; line-height: 1.1"><span style="{SILVER}; display: inline-block">Experience it. Learn it.</span> <span style="display: inline-block; {GREEN}">Celebrate it.</span></div>
    <div>{credits(40, 38, 100, 190, 'Office of Student Affairs<br>(OSA), NUTECH')}</div>
  </div>
'''
if __name__=='__main__':
    root=sys.argv[1]; os.makedirs(root,exist_ok=True)
    open(os.path.join(root,'Main.dc.html'),'w').write(page('Accessibility &amp; Inclusion Summit 2026 · banner',BW,BH,banner))
    open(os.path.join(root,'Summit-Standee.dc.html'),'w').write(page('Accessibility &amp; Inclusion Summit 2026 · standee',SW,SH,standee))
    print('ok')
