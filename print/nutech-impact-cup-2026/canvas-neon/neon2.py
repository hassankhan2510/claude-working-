import math, json, os, re, sys
# asset urls for the neon canvas
U=dict(PHOTO='/_blob/8ec6d27751a5f513aa640a11ac92a06f', SEAL1='/_blob/54ef944a1145be6de60d28a494f7648e',
       SEAL2='/_blob/13ab4aab19c0a91b68fa897e932ea1c1', NEXW='/_blob/f1ac8c11dba56e9df29b67ad5f9ac33f')

def star(cx,cy,R,r):
    p=[]
    for i in range(10):
        a=-math.pi/2+i*math.pi/5; rr=R if i%2==0 else r
        p.append(f'{cx+rr*math.cos(a):.1f},{cy+rr*math.sin(a):.1f}')
    return ' '.join(p)

def build(v):
    G=v['glow']; GW=v['glow_wide']; CORE=v['core']; ACC=v['accent_txt']
    # ---- restrained light trails: edges + base only ----
    def trail(d,w=1.0,op=1.0):
        return (f'<path d="{d}" fill="none" stroke="{GW}" stroke-width="{int(40*w)}" stroke-linecap="round" opacity="{0.18*op:.2f}" filter="url(#gL)"/>'
                f'<path d="{d}" fill="none" stroke="{G}" stroke-width="{int(8*w)}" stroke-linecap="round" opacity="{0.55*op:.2f}" filter="url(#gM)"/>'
                f'<path d="{d}" fill="none" stroke="{CORE}" stroke-width="{2.5*w:.1f}" stroke-linecap="round" opacity="{0.8*op:.2f}"/>')
    curves=[('M -60 2500 C 200 3000, 190 3900, -60 4500',1,1),('M 2940 2500 C 2680 3000, 2690 3900, 2940 4500',1,1),
            ('M -60 4900 C 150 5300, 140 5800, -60 6100',.6,.7),('M 2940 4900 C 2730 5300, 2740 5800, 2940 6100',.6,.7),
            ('M -200 6700 C 700 6480, 1700 6900, 3100 6620',1,1),('M -200 6840 C 900 6620, 2000 6960, 3100 6800',.6,.8)]
    bg=(f'<svg aria-hidden="true" width="2880" height="6912" viewBox="0 0 2880 6912" style="position: absolute; left: 0; top: 0">'
        '<defs><filter id="gL" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="26"/></filter>'
        '<filter id="gM" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5"/></filter>'
        f'<linearGradient id="sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{GW}" stop-opacity="0.16"/><stop offset="1" stop-color="{GW}" stop-opacity="0"/></linearGradient></defs>'
        '<path d="M -200 6700 C 700 6480, 1700 6900, 3100 6620 L 3100 7000 L -200 7000 Z" fill="url(#sh)"/>'
        + ''.join(trail(d,w,o) for d,w,o in curves) + '</svg>')

    silver=('<linearGradient id="sH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4f575c"/><stop offset=".16" stop-color="#e6eaec"/><stop offset=".3" stop-color="#ffffff"/><stop offset=".46" stop-color="#8f989d"/><stop offset=".6" stop-color="#f3f5f6"/><stop offset=".8" stop-color="#5f686d"/><stop offset="1" stop-color="#c2c9cc"/></linearGradient>'
            '<linearGradient id="sV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#8c959a"/><stop offset="1" stop-color="#e9edef"/></linearGradient>'
            '<linearGradient id="rim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#15191b"/><stop offset="1" stop-color="#6f787d"/></linearGradient>'
            '<linearGradient id="pl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#050607"/><stop offset=".5" stop-color="#2c3236"/><stop offset="1" stop-color="#050607"/></linearGradient>'
            '<filter id="tg" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="12"/></filter>'
            '<filter id="tb" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter>')
    def orbit(sweep):
        d=f'M 40 470 A 460 135 0 0 {sweep} 960 470'
        return (f'<g transform="rotate(-14 500 470)"><path d="{d}" fill="none" stroke="{GW}" stroke-width="34" opacity=".35" filter="url(#tg)"/>'
                f'<path d="{d}" fill="none" stroke="{G}" stroke-width="12"/><path d="{d}" fill="none" stroke="{CORE}" stroke-width="4"/></g>')
    use_orbit=v['hero']!='ring'
    tw,tl,tt=(1200,840,520) if use_orbit else (1000,940,800)
    trophy=(f'<svg aria-hidden="true" width="{tw}" height="{int(tw*1.2)}" viewBox="0 0 1000 1200" style="position: absolute; left: {tl}px; top: {tt}px; overflow: visible"><defs>{silver}</defs>'
     f'<ellipse cx="500" cy="1150" rx="520" ry="80" fill="{GW}" opacity=".18" filter="url(#tg)"/>'
     + (orbit(1) if use_orbit else '') +
     '<path d="M 250 215 C 55 205, 55 525, 345 565" fill="none" stroke="url(#sV)" stroke-width="44" stroke-linecap="round"/>'
     '<path d="M 750 215 C 945 205, 945 525, 655 565" fill="none" stroke="url(#sV)" stroke-width="44" stroke-linecap="round"/>'
     '<path d="M 210 150 L 790 150 C 790 430, 690 640, 548 712 L 548 760 L 452 760 L 452 712 C 310 640, 210 430, 210 150 Z" fill="url(#sH)"/>'
     '<path d="M 295 200 C 295 400, 350 560, 430 640" fill="none" stroke="#ffffff" stroke-width="26" stroke-linecap="round" opacity=".6" filter="url(#tb)"/>'
     '<ellipse cx="500" cy="150" rx="292" ry="46" fill="url(#sH)"/><ellipse cx="500" cy="150" rx="264" ry="33" fill="url(#rim)"/>'
     '<rect x="468" y="750" width="64" height="130" fill="url(#sH)"/><ellipse cx="500" cy="795" rx="82" ry="24" fill="url(#sH)"/>'
     '<ellipse cx="500" cy="880" rx="125" ry="26" fill="url(#sH)"/>'
     '<path d="M 380 880 L 620 880 L 690 965 L 310 965 Z" fill="url(#sH)"/><ellipse cx="500" cy="965" rx="192" ry="22" fill="url(#sH)"/>'
     '<path d="M 245 985 L 755 985 L 800 1185 L 200 1185 Z" fill="url(#pl)"/>'
     '<rect x="232" y="1030" width="536" height="22" fill="url(#sH)" opacity=".85"/><path d="M 245 985 L 755 985" stroke="#9aa3a8" stroke-width="6"/>'
     f'<polygon points="{star(805,70,78,32)}" fill="url(#sH)" stroke="#ffffff" stroke-width="3"/><rect x="796" y="140" width="18" height="70" fill="url(#sV)"/>'
     + (orbit(0) if use_orbit else '') + '</svg>')

    gold=('<linearGradient id="gH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7a4d06"/><stop offset=".22" stop-color="#FFE7A0"/><stop offset=".42" stop-color="#E0A126"/><stop offset=".6" stop-color="#FFF4C8"/><stop offset=".8" stop-color="#A86C10"/><stop offset="1" stop-color="#F4C65A"/></linearGradient>'
          '<radialGradient id="spark"><stop offset="0" stop-color="#FFF6D6" stop-opacity=".8"/><stop offset=".3" stop-color="#FFD35A" stop-opacity=".35"/><stop offset="1" stop-color="#FFB020" stop-opacity="0"/></radialGradient>')
    leaves=[]
    for side in (-1,1):
        for k in range(9):
            t=math.radians(200-k*15)
            cx=500-side*400*math.cos(t); cy=560+400*math.sin(t)
            ang=math.degrees(t)+90; rot=(-ang if side==1 else ang)+40*side
            leaves.append(f'<ellipse cx="{cx:.0f}" cy="{cy:.0f}" rx="58" ry="22" transform="rotate({rot:.0f} {cx:.0f} {cy:.0f})" fill="url(#gH)"/>')
    gtrophy=(f'<svg aria-hidden="true" width="640" height="640" viewBox="0 0 1000 1000" style="flex: none"><defs>{gold}</defs>'
     '<circle cx="520" cy="200" r="260" fill="url(#spark)"/>' + ''.join(leaves) +
     '<path d="M 330 260 C 190 255, 200 470, 400 500" fill="none" stroke="url(#gH)" stroke-width="34" stroke-linecap="round"/>'
     '<path d="M 670 260 C 810 255, 800 470, 600 500" fill="none" stroke="url(#gH)" stroke-width="34" stroke-linecap="round"/>'
     '<path d="M 300 220 L 700 220 C 700 440, 620 590, 535 630 L 535 680 L 465 680 L 465 630 C 380 590, 300 440, 300 220 Z" fill="url(#gH)"/>'
     '<ellipse cx="500" cy="220" rx="202" ry="32" fill="url(#gH)"/><ellipse cx="500" cy="220" rx="180" ry="22" fill="#5a3a06"/>'
     '<ellipse cx="500" cy="690" rx="90" ry="20" fill="url(#gH)"/><path d="M 400 700 L 600 700 L 650 800 L 350 800 Z" fill="url(#gH)"/>'
     '<rect x="320" y="800" width="360" height="90" rx="10" fill="#1a1205"/><rect x="320" y="820" width="360" height="14" fill="url(#gH)"/></svg>')

    IC=v['icon']
    def icon(paths,size):
        return f'<svg aria-hidden="true" width="{size}" height="{size}" viewBox="0 0 24 24" fill="none" stroke="{v.get('icon_stroke',IC)}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex: none">{paths}</svg>'
    I_ACC='<circle cx="16" cy="4" r="1"/><path d="m18 19 1-7-6 1"/><path d="m5 8 3-3 5.5 3-2.36 3.5"/><path d="M4.24 14.5a5 5 0 0 0 6.88 6"/><path d="M13.76 17.5a5 5 0 0 0-6.88-6"/>'
    I_HEART='<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>'
    I_CAL='<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/>'
    I_PIN='<path d="M20 10c0 4.99-5.53 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.53 20.19 4 14.99 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>'

    SILVER='background: linear-gradient(180deg, #ffffff 0%, #f3f6f7 36%, #a3acb1 50%, #e9edef 64%, #ffffff 100%); -webkit-background-clip: text; background-clip: text; color: transparent; filter: drop-shadow(0 8px 0 rgba(0,0,0,.45))'
    YEAR=v['year_txt']
    GOLD='background: linear-gradient(180deg, #FFF3C4 0%, #FFD45E 40%, #E09A1E 70%, #FFE08A 100%); -webkit-background-clip: text; background-clip: text; color: transparent'
    DIV='<div style="width: 3px; height: 190px; background: rgba(255,255,255,.55); flex: none"></div>'
    RL='<div style="flex: 1; height: 4px; background: linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,.7))"></div>'
    RR='<div style="flex: 1; height: 4px; background: linear-gradient(90deg, rgba(255,255,255,.7), rgba(255,255,255,0))"></div>'
    CZ='<svg aria-hidden="true" width="140" height="140" viewBox="0 0 200 200"><circle cx="100" cy="100" r="70" fill="none" stroke="#FF2E45" stroke-width="22" stroke-linecap="round" stroke-dasharray="356.5 439.8" transform="rotate(-105 100 100)"/><circle cx="100" cy="100" r="15" fill="#FF2E45"/></svg>'
    CARD=f'flex: 1; border-radius: 64px; padding: 56px 50px; background: {v["card_bg"]}; border: 4px solid {v["card_border"]}; display: flex; flex-direction: column; align-items: center; text-align: center'
    MUTED=v['muted']; LABEL=v['label']

    if v['hero']=='ring':
        hero=f'''  <div aria-hidden="true" style="position: absolute; left: 0; top: 150px; width: 2880px; height: 2100px; background: repeating-conic-gradient(from 0deg at 50% 50%, {v['ray']} 0deg 3deg, rgba(0,0,0,0) 3deg 10deg); -webkit-mask-image: radial-gradient(closest-side, #000 30%, transparent 100%); mask-image: radial-gradient(closest-side, #000 30%, transparent 100%)"></div>
  <div style="position: absolute; left: 740px; top: 520px; width: 1400px; height: 1400px; border-radius: 50%; overflow: hidden">
    <img src="{U['PHOTO']}" alt="NUTECH campus, Islamabad" style="width: 100%; height: 100%; object-fit: cover; object-position: 55% 62%; filter: brightness(.85) saturate(1.15)">
    <div aria-hidden="true" style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,.25) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 50%, {v['bg_end']} 100%)"></div>
  </div>
  <div aria-hidden="true" style="position: absolute; left: 715px; top: 495px; width: 1450px; height: 1450px; border-radius: 50%; border: 12px solid {G}; box-sizing: border-box; box-shadow: 0 0 24px {v['glow_soft']}, inset 0 0 18px {v['glow_soft']}"></div>
'''
    else:
        hero=f'''  <img src="{U['PHOTO']}" alt="NUTECH campus, Islamabad" style="position: absolute; left: 0; top: 760px; width: 2880px; height: 1564px; object-fit: cover; filter: brightness(.8) saturate(1.15); -webkit-mask-image: linear-gradient(180deg, transparent 0%, #000 34%, #000 70%, transparent 100%); mask-image: linear-gradient(180deg, transparent 0%, #000 34%, #000 70%, transparent 100%)">
  <div aria-hidden="true" style="position: absolute; left: 0; right: 0; top: 760px; height: 1564px; background: linear-gradient(90deg, {v['bg_end']} 0%, rgba(0,0,0,0) 20%, rgba(0,0,0,0) 80%, {v['bg_end']} 100%)"></div>
'''

    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{v['title']}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,500..900;1,500..900&amp;display=swap" rel="stylesheet">
<style>
body{{margin:0}}
a{{color:{IC}}}a:hover{{color:#fff}}
</style>
</helmet>
<div style="width: 2880px; height: 6912px; position: relative; overflow: hidden; background: {v['bg']}; font-family: 'Montserrat', sans-serif; color: #FFFFFF">

{hero}
  {bg}

  <!-- partner logos (nothing drawn over them) -->
  <div style="position: absolute; left: 120px; right: 120px; top: 130px; height: 300px; display: flex; align-items: center; justify-content: center; gap: 54px; background: {v['bg_top']}">
    <div style="display: flex; align-items: center; gap: 34px">
      <img src="{U['SEAL1']}" alt="NUTECH seal" style="width: 240px; height: 240px; border-radius: 50%; background: #fff; padding: 8px; box-sizing: border-box">
      <div style="font-size: 42px; font-weight: 600; line-height: 1.15; letter-spacing: .02em">NATIONAL UNIVERSITY<br>OF TECHNOLOGY<br><span style="font-size: 58px; font-weight: 800">NUTECH</span></div>
    </div>
    {DIV}
    <img src="{U['SEAL2']}" alt="NUTECH Accessibility and Inclusion Society seal" style="width: 240px; height: 240px; border-radius: 50%; object-fit: cover">
    {DIV}
    <img src="{U['NEXW']}" alt="NexAura" style="height: 92px">
    {DIV}
    <div style="display: flex; flex-direction: column; align-items: center; gap: 8px">
      {CZ}
      <div style="font-size: 48px; font-weight: 600; letter-spacing: .06em; white-space: nowrap">COHORT <span style="color: #FF2E45">ZERO</span></div>
    </div>
  </div>

  {trophy}

  <!-- everything below the trophy flows in one column, so nothing can overlap -->
  <div style="position: absolute; left: 150px; right: 150px; top: 1980px; bottom: 380px; display: flex; flex-direction: column; justify-content: space-between; align-items: stretch">

    <div style="text-align: center; font-weight: 900; font-size: 300px; line-height: 1.02; letter-spacing: -0.005em; text-transform: uppercase">
      <div style="{SILVER}">Impact</div>
      <div style="{SILVER}">Innovators</div>
      <div><span style="display: inline-block; {SILVER}">Cup</span>&#160;<span style="display: inline-block; {YEAR}">2026</span></div>
    </div>

    <div style="display: flex; justify-content: center">
      <div style="padding: 44px 120px; border-radius: 999px; border: 6px solid {G}; background: {v['pill_bg']}; box-shadow: 0 0 22px {v['glow_soft']}; font-size: 124px; font-weight: 700; font-style: italic; line-height: 1.1; white-space: nowrap">Build tech that <span style="color: {ACC}">changes lives.</span></div>
    </div>

    <div style="text-align: center">
      <div style="display: flex; align-items: center; gap: 50px">{RL}<div style="font-size: 72px; font-weight: 600; letter-spacing: .55em; padding-left: .55em">THEME</div>{RR}</div>
      <div style="margin-top: 30px; font-size: 108px; font-weight: 700; line-height: 1.15">Technology for <span style="color: {ACC}">Accessibility</span> &amp; <span style="color: {ACC}">Health</span></div>
    </div>

    <div style="display: flex; align-items: stretch; gap: 60px">
      <div style="flex: 1; display: flex; flex-direction: column; align-items: center; text-align: center">
        <div style="width: 280px; height: 280px; border-radius: 50%; background: radial-gradient(circle at 35% 30%, {v['disc_light']} 0%, {v['disc_dark']} 75%); box-shadow: 0 0 0 8px rgba(255,255,255,.10), 0 0 50px {v['glow_soft']}; display: flex; align-items: center; justify-content: center">{icon(I_ACC,160)}</div>
        <div style="margin-top: 40px; font-size: 54px; font-weight: 700; letter-spacing: .2em; color: {LABEL}">TRACK 01</div>
        <div style="margin-top: 6px; font-size: 104px; font-weight: 800; line-height: 1.08">Accessibility Tech</div>
        <div style="margin-top: 16px; font-size: 50px; font-weight: 500; line-height: 1.35; color: {MUTED}; max-width: 1050px">Tools that remove barriers for persons with special abilities</div>
      </div>
      <div style="width: 4px; background: linear-gradient(180deg, rgba(255,255,255,0), {G}, rgba(255,255,255,0)); flex: none; opacity: .8"></div>
      <div style="flex: 1; display: flex; flex-direction: column; align-items: center; text-align: center">
        <div style="width: 280px; height: 280px; border-radius: 50%; background: radial-gradient(circle at 35% 30%, {v['disc_light']} 0%, {v['disc_dark']} 75%); box-shadow: 0 0 0 8px rgba(255,255,255,.10), 0 0 50px {v['glow_soft']}; display: flex; align-items: center; justify-content: center">{icon(I_HEART,160)}</div>
        <div style="margin-top: 40px; font-size: 54px; font-weight: 700; letter-spacing: .2em; color: {LABEL}">TRACK 02</div>
        <div style="margin-top: 6px; font-size: 104px; font-weight: 800; line-height: 1.08">HealthTech</div>
        <div style="margin-top: 16px; font-size: 50px; font-weight: 500; line-height: 1.35; color: {MUTED}; max-width: 1050px">Ideas that improve health, care and wellbeing</div>
      </div>
    </div>

    <div>
      <div style="display: flex; align-items: center">
        <div style="flex: 1; display: flex; align-items: center; justify-content: center; gap: 46px">{icon(I_CAL,180)}<div style="font-size: 100px; font-weight: 800; line-height: 1.12">16–17<br>Dec 2026</div></div>
        <div style="width: 3px; height: 220px; background: rgba(255,255,255,.5); flex: none"></div>
        <div style="flex: 1; display: flex; align-items: center; justify-content: center; gap: 46px">{icon(I_PIN,180)}<div style="font-size: 100px; font-weight: 800; line-height: 1.12">NUTECH<br>Islamabad</div></div>
      </div>
      <div style="margin-top: 40px; display: flex; justify-content: center; gap: 70px; font-size: 50px; font-weight: 600; color: {MUTED}">
        <span>Day 1 · Wed 16 Dec · <span style="color: #fff">Project Display</span></span>
        <span>Day 2 · Thu 17 Dec · <span style="color: #fff">Grand Finale &amp; Awards</span></span>
      </div>
    </div>

    <div style="border-radius: 140px; padding: 6px; background: linear-gradient(90deg, #7a5a12, #FFE08A 25%, #C8901E 50%, #FFE9A8 75%, #8a6414); box-shadow: 0 0 40px rgba(255,190,60,.28)">
      <div style="border-radius: 134px; background: radial-gradient(900px 600px at 20% 50%, #34250A 0%, #100C04 60%, #070502 100%); display: flex; align-items: center; gap: 30px; padding: 40px 90px 40px 40px">
        {gtrophy}
        <div style="flex: 1; text-align: center">
          <div style="font-size: 84px; font-weight: 700; line-height: 1.15">Top 3 Teams Win</div>
          <div style="white-space: nowrap; line-height: 1.05"><span style="font-size: 220px; font-weight: 900; {GOLD}">100,000</span> <span style="margin-left: 28px; font-size: 124px; font-weight: 900; {GOLD}">PKR</span></div>
          <div style="font-size: 84px; font-weight: 600; line-height: 1.15">in API Credits</div>
          <div style="margin-top: 28px; font-size: 54px; font-weight: 700; color: #F3E3B5; white-space: nowrap"><span style="color: #FFD45E">1st</span> 50,000 &#160;·&#160; <span style="color: #FFD45E">2nd</span> 30,000 &#160;·&#160; <span style="color: #FFD45E">3rd</span> 20,000</div>
          <div style="margin-top: 24px; display: flex; align-items: center; justify-content: center; gap: 22px; font-size: 44px; font-weight: 600; color: #D9C792">powered by <img src="{U['NEXW']}" alt="NexAura" style="height: 60px"></div>
        </div>
      </div>
    </div>

    <div style="text-align: center">
      <div style="display: flex; align-items: center; gap: 50px">{RL}<div style="font-size: 66px; font-weight: 600; white-space: nowrap">+ Certificates for All Presenters</div>{RR}</div>
    </div>

    <div style="text-align: center">
      <div style="display: flex; align-items: center; gap: 40px; font-style: italic; font-weight: 800; font-size: 116px; line-height: 1.12">{RL}<div style="white-space: nowrap">Accessibility &amp; Inclusion</div>{RR}</div>
      <div style="font-style: italic; font-weight: 800; font-size: 116px; line-height: 1.12">Summit <span style="color: {ACC}">2026</span></div>
      <div style="margin-top: 44px; font-style: italic; font-weight: 600; font-size: 80px">Access for All, <span style="color: {ACC}">Inclusion Always.</span></div>
    </div>

  </div>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":2880,"height":6912}}}}'>
class Component extends DCLogic {{
  renderVals() {{
    return {{}};
  }}
}}
</script>
</body>
</html>
'''

GREEN_YEAR='background: linear-gradient(180deg, #E4FF6A 0%, #5CF03A 55%, #1DB33C 100%); -webkit-background-clip: text; background-clip: text; color: transparent; filter: drop-shadow(0 8px 0 rgba(0,0,0,.45))'
GOLD_YEAR='background: linear-gradient(180deg, #FFF3C4 0%, #FFD45E 40%, #E09A1E 70%, #FFE08A 100%); -webkit-background-clip: text; background-clip: text; color: transparent; filter: drop-shadow(0 8px 0 rgba(0,0,0,.45))'
CYAN_YEAR='background: linear-gradient(180deg, #E0FF7A 0%, #6CF04A 55%, #20B45A 100%); -webkit-background-clip: text; background-clip: text; color: transparent; filter: drop-shadow(0 8px 0 rgba(0,0,0,.45))'
green=dict(glow='#3BFF74',glow_wide='#18E35A',core='#DFFFE8',glow_soft='rgba(77,255,126,.45)',accent_txt='#6BFF4A',icon='#5DFF86',
  label='#8DFFA8',muted='#BFE3CB',card_bg='rgba(10,60,32,.55)',card_border='rgba(120,255,160,.35)',pill_bg='rgba(2,30,14,.8)',
  bg='radial-gradient(1600px 1200px at 50% 1400px, #0C5029 0%, rgba(12,80,41,0) 70%), linear-gradient(180deg, #021B0E 0%, #03140B 50%, #021A0D 100%)',
  bg_end='#03160C', bg_top='rgba(0,0,0,0)', ray='rgba(77,255,126,.10)', year_txt=GREEN_YEAR, disc_light='#3FE57A', disc_dark='#0A5A2B', icon_stroke='#FFFFFF')
VARIANTS={
 'Main.dc.html':dict(green, title='Impact Innovators Cup 2026 · Emerald Neon', hero='photo'),
 'Spotlight-Ring.dc.html':dict(green, title='Impact Innovators Cup 2026 · Spotlight Ring', hero='ring', year_txt=GOLD_YEAR),
 'Electric-Night.dc.html':dict(green, title='Impact Innovators Cup 2026 · Electric Night', hero='photo',
   glow='#3BE3FF',glow_wide='#12C8F0',core='#E2FBFF',glow_soft='rgba(59,227,255,.45)',icon='#5FE9FF',label='#8CEEFF',muted='#BCDDEB',
   card_bg='rgba(10,50,72,.55)',card_border='rgba(110,225,255,.35)',pill_bg='rgba(2,16,30,.8)',
   bg='radial-gradient(1600px 1200px at 50% 1400px, #0A3A57 0%, rgba(10,58,87,0) 70%), linear-gradient(180deg, #020F1C 0%, #030A14 50%, #020E1A 100%)',
   bg_end='#020C17', year_txt=CYAN_YEAR, disc_light='#3FD2FF', disc_dark='#08496B'),
}
if __name__=='__main__':
    root=sys.argv[1]
    for name,v in VARIANTS.items():
        open(os.path.join(root,name),'w').write(build(v)); print(name)
