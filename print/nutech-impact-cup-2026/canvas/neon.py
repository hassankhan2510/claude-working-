import math
OUT='/tmp/claude-0/s/027790495883/scratchpad/dcanvas/project/Neon Campus.dc.html'
PHOTO='/_blob/d30f063dbe5242d212086ef9b203ca1e'
SEAL1='/_blob/d5304435d3602889167b316d83984bc4'
SEAL2='/_blob/74078b28ff1d6021459fa011e960330b'
NEXW='/_blob/63a0590995c5313b2135cdff98073b9f'

def swoosh(d, w=1.0):
    return (f'<path d="{d}" fill="none" stroke="#18E35A" stroke-width="{int(56*w)}" stroke-linecap="round" opacity="0.38" filter="url(#gL)"/>'
            f'<path d="{d}" fill="none" stroke="#3BFF74" stroke-width="{int(14*w)}" stroke-linecap="round" opacity="0.9" filter="url(#gM)"/>'
            f'<path d="{d}" fill="none" stroke="#DFFFE8" stroke-width="{3.5*w:.1f}" stroke-linecap="round"/>')
curves=[
 ('M -200 1500 C 400 700, 1500 380, 3100 560',1.0),
 ('M -200 1180 C 600 520, 1600 260, 3100 240',0.6),
 ('M 1700 -100 C 2500 300, 2800 760, 3100 1400',0.8),
 ('M -120 2250 C 430 2900, 380 4000, -120 4750',1.0),
 ('M -120 2700 C 260 3200, 260 3900, -120 4350',0.55),
 ('M 3000 2250 C 2450 2900, 2500 4000, 3000 4750',1.0),
 ('M 3000 2700 C 2620 3200, 2620 3900, 3000 4350',0.55),
 ('M -120 4950 C 330 5350, 240 6000, -120 6300',0.7),
 ('M 3000 4950 C 2550 5350, 2640 6000, 3000 6300',0.7),
 ('M -200 6560 C 700 6250, 1700 6950, 3100 6450',1.0),
 ('M -200 6780 C 900 6480, 2000 7000, 3100 6700',0.7),
 ('M -200 6380 C 900 6720, 1900 6260, 3100 6620',0.5),
]
sheets=[
 'M -200 1500 C 400 700, 1500 380, 3100 560 L 3100 760 C 1500 600, 500 900, -200 1800 Z',
 'M -200 6560 C 700 6250, 1700 6950, 3100 6450 L 3100 7000 L -200 7000 Z',
 'M -120 2250 C 430 2900, 380 4000, -120 4750 Z',
 'M 3000 2250 C 2450 2900, 2500 4000, 3000 4750 Z',
]
bg=('<svg aria-hidden="true" width="2880" height="6912" viewBox="0 0 2880 6912" style="position: absolute; left: 0; top: 0">'
    '<defs><filter id="gL" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="30"/></filter>'
    '<filter id="gM" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7"/></filter>'
    '<linearGradient id="sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22F062" stop-opacity="0.28"/><stop offset="1" stop-color="#22F062" stop-opacity="0"/></linearGradient></defs>'
    + ''.join(f'<path d="{s}" fill="url(#sh)"/>' for s in sheets)
    + ''.join(swoosh(d,w) for d,w in curves) + '</svg>')

# ---------- silver trophy ----------
silver=('<linearGradient id="sH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4f575c"/><stop offset=".16" stop-color="#e6eaec"/><stop offset=".3" stop-color="#ffffff"/><stop offset=".46" stop-color="#8f989d"/><stop offset=".6" stop-color="#f3f5f6"/><stop offset=".8" stop-color="#5f686d"/><stop offset="1" stop-color="#c2c9cc"/></linearGradient>'
        '<linearGradient id="sV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#8c959a"/><stop offset="1" stop-color="#e9edef"/></linearGradient>'
        '<linearGradient id="rim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#15191b"/><stop offset="1" stop-color="#6f787d"/></linearGradient>'
        '<linearGradient id="pl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#050607"/><stop offset=".5" stop-color="#2c3236"/><stop offset="1" stop-color="#050607"/></linearGradient>'
        '<filter id="tg" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="14"/></filter>'
        '<filter id="tb" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter>')
def orbit(sweep):
    d=f'M 40 470 A 460 135 0 0 {sweep} 960 470'
    return (f'<g transform="rotate(-14 500 470)"><path d="{d}" fill="none" stroke="#1BEA5C" stroke-width="46" opacity=".55" filter="url(#tg)"/>'
            f'<path d="{d}" fill="none" stroke="#45FF7C" stroke-width="16"/><path d="{d}" fill="none" stroke="#E6FFEE" stroke-width="5"/></g>')
def star(cx,cy,R,r):
    pts=[]
    for i in range(10):
        a=-math.pi/2+i*math.pi/5; rr=R if i%2==0 else r
        pts.append(f'{cx+rr*math.cos(a):.1f},{cy+rr*math.sin(a):.1f}')
    return ' '.join(pts)
trophy=(f'<svg aria-hidden="true" width="1300" height="1560" viewBox="0 0 1000 1200" style="position: absolute; left: 790px; top: 500px; overflow: visible"><defs>{silver}</defs>'
 '<ellipse cx="500" cy="1150" rx="520" ry="90" fill="#2BFF6A" opacity=".25" filter="url(#tg)"/>'
 + orbit(1) +
 '<path d="M 250 215 C 55 205, 55 525, 345 565" fill="none" stroke="url(#sV)" stroke-width="44" stroke-linecap="round"/>'
 '<path d="M 750 215 C 945 205, 945 525, 655 565" fill="none" stroke="url(#sV)" stroke-width="44" stroke-linecap="round"/>'
 '<path d="M 210 150 L 790 150 C 790 430, 690 640, 548 712 L 548 760 L 452 760 L 452 712 C 310 640, 210 430, 210 150 Z" fill="url(#sH)"/>'
 '<path d="M 295 200 C 295 400, 350 560, 430 640" fill="none" stroke="#ffffff" stroke-width="26" stroke-linecap="round" opacity=".6" filter="url(#tb)"/>'
 '<ellipse cx="500" cy="150" rx="292" ry="46" fill="url(#sH)"/><ellipse cx="500" cy="150" rx="264" ry="33" fill="url(#rim)"/>'
 '<rect x="468" y="750" width="64" height="130" fill="url(#sH)"/><ellipse cx="500" cy="795" rx="82" ry="24" fill="url(#sH)"/>'
 '<ellipse cx="500" cy="880" rx="125" ry="26" fill="url(#sH)"/>'
 '<path d="M 380 880 L 620 880 L 690 965 L 310 965 Z" fill="url(#sH)"/><ellipse cx="500" cy="965" rx="192" ry="22" fill="url(#sH)"/>'
 '<path d="M 245 985 L 755 985 L 800 1185 L 200 1185 Z" fill="url(#pl)"/>'
 '<rect x="232" y="1030" width="536" height="22" fill="url(#sH)" opacity=".85"/>'
 '<path d="M 245 985 L 755 985" stroke="#9aa3a8" stroke-width="6"/>'
 f'<polygon points="{star(805,70,78,32)}" fill="url(#sH)" stroke="#ffffff" stroke-width="3"/>'
 '<rect x="796" y="140" width="18" height="70" fill="url(#sV)"/>'
 + orbit(0) + '</svg>')

# ---------- gold trophy with laurels ----------
gold=('<linearGradient id="gH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7a4d06"/><stop offset=".22" stop-color="#FFE7A0"/><stop offset=".42" stop-color="#E0A126"/><stop offset=".6" stop-color="#FFF4C8"/><stop offset=".8" stop-color="#A86C10"/><stop offset="1" stop-color="#F4C65A"/></linearGradient>'
      '<radialGradient id="spark"><stop offset="0" stop-color="#FFF6D6"/><stop offset=".25" stop-color="#FFD35A" stop-opacity=".7"/><stop offset="1" stop-color="#FFB020" stop-opacity="0"/></radialGradient>')
leaves=[]
for side in (-1,1):
    for k in range(9):
        t=math.radians(200-k*15)  # sweep up the side
        cx=500+side*400*math.cos(t)*-1; cy=560-400*math.sin(t)*-1
        # tangent angle
        ang=math.degrees(t)+90
        rot=(-ang if side==1 else ang)
        leaves.append(f'<ellipse cx="{cx:.0f}" cy="{cy:.0f}" rx="58" ry="22" transform="rotate({(rot+40*side):.0f} {cx:.0f} {cy:.0f})" fill="url(#gH)"/>')
laurel=''.join(leaves)
gtrophy=(f'<svg aria-hidden="true" width="820" height="820" viewBox="0 0 1000 1000" style="position: absolute; left: -70px; top: -60px; overflow: visible"><defs>{gold}</defs>'
 '<circle cx="520" cy="180" r="300" fill="url(#spark)"/>'
 + laurel +
 '<path d="M 330 260 C 190 255, 200 470, 400 500" fill="none" stroke="url(#gH)" stroke-width="34" stroke-linecap="round"/>'
 '<path d="M 670 260 C 810 255, 800 470, 600 500" fill="none" stroke="url(#gH)" stroke-width="34" stroke-linecap="round"/>'
 '<path d="M 300 220 L 700 220 C 700 440, 620 590, 535 630 L 535 680 L 465 680 L 465 630 C 380 590, 300 440, 300 220 Z" fill="url(#gH)"/>'
 '<ellipse cx="500" cy="220" rx="202" ry="32" fill="url(#gH)"/><ellipse cx="500" cy="220" rx="180" ry="22" fill="#5a3a06"/>'
 '<ellipse cx="500" cy="690" rx="90" ry="20" fill="url(#gH)"/>'
 '<path d="M 400 700 L 600 700 L 650 800 L 350 800 Z" fill="url(#gH)"/>'
 '<rect x="320" y="800" width="360" height="90" rx="10" fill="#1a1205"/><rect x="320" y="820" width="360" height="14" fill="url(#gH)"/>'
 '</svg>')

# ---------- icons (stroke) ----------
def icon(paths, size, color='#5DFF86'):
    return (f'<svg aria-hidden="true" width="{size}" height="{size}" viewBox="0 0 24 24" fill="none" stroke="{color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="filter: drop-shadow(0 0 18px rgba(80,255,130,.8)); flex: none">{paths}</svg>')
I_ACC='<circle cx="16" cy="4" r="1"/><path d="m18 19 1-7-6 1"/><path d="m5 8 3-3 5.5 3-2.36 3.5"/><path d="M4.24 14.5a5 5 0 0 0 6.88 6"/><path d="M13.76 17.5a5 5 0 0 0-6.88-6"/>'
I_HEART='<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>'
I_CAL='<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/>'
I_PIN='<path d="M20 10c0 4.99-5.53 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.53 20.19 4 14.99 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>'

SILVER_TXT='background: linear-gradient(180deg, #ffffff 0%, #f3f6f7 36%, #a3acb1 50%, #e9edef 64%, #ffffff 100%); -webkit-background-clip: text; background-clip: text; color: transparent; filter: drop-shadow(0 10px 0 rgba(0,0,0,.5)) drop-shadow(0 0 40px rgba(0,0,0,.7))'
GREEN_TXT='background: linear-gradient(180deg, #E4FF6A 0%, #5CF03A 55%, #1DB33C 100%); -webkit-background-clip: text; background-clip: text; color: transparent; filter: drop-shadow(0 0 30px rgba(90,255,80,.55)) drop-shadow(0 10px 0 rgba(0,0,0,.45))'
GOLD_TXT='background: linear-gradient(180deg, #FFF3C4 0%, #FFD45E 40%, #E09A1E 70%, #FFE08A 100%); -webkit-background-clip: text; background-clip: text; color: transparent; filter: drop-shadow(0 0 26px rgba(255,190,60,.45))'
DIV='<div style="width: 4px; height: 210px; background: linear-gradient(180deg, transparent, rgba(255,255,255,.75), transparent); flex: none"></div>'
RULE_L='<div style="flex: 1; height: 5px; background: linear-gradient(90deg, transparent, rgba(255,255,255,.85))"></div>'
RULE_R='<div style="flex: 1; height: 5px; background: linear-gradient(90deg, rgba(255,255,255,.85), transparent)"></div>'
CZ='<svg aria-hidden="true" width="150" height="150" viewBox="0 0 200 200"><circle cx="100" cy="100" r="70" fill="none" stroke="#FF2E45" stroke-width="22" stroke-linecap="round" stroke-dasharray="356.5 439.8" transform="rotate(-105 100 100)"/><circle cx="100" cy="100" r="15" fill="#FF2E45"/></svg>'
CARD='flex: 1; border-radius: 80px; padding: 60px 50px; background: linear-gradient(180deg, rgba(22,96,52,.55), rgba(3,28,15,.72)); border: 5px solid rgba(100,255,150,.55); box-shadow: 0 0 60px rgba(60,255,120,.22), inset 0 0 60px rgba(60,255,120,.10); display: flex; flex-direction: column; align-items: center; text-align: center'

html=f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Impact Innovators Cup 2026 · Neon Campus</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,500..900;1,500..900&amp;display=swap" rel="stylesheet">
<style>
body{{margin:0}}
a{{color:#5DFF86}}a:hover{{color:#fff}}
</style>
</helmet>
<div style="width: 2880px; height: 6912px; position: relative; overflow: hidden; background: radial-gradient(1700px 1300px at 50% 1500px, #0E5C2F 0%, rgba(14,92,47,0) 70%), radial-gradient(1600px 1200px at 50% 5200px, #0A4A26 0%, rgba(10,74,38,0) 70%), linear-gradient(180deg, #021B0E 0%, #03140B 50%, #021A0D 100%); font-family: 'Montserrat', sans-serif; color: #FFFFFF">

  <!-- campus photo, faded into the field -->
  <img src="{PHOTO}" alt="NUTECH campus, Islamabad" style="position: absolute; left: 0; top: 880px; width: 2880px; height: 1564px; object-fit: cover; filter: brightness(.82) saturate(1.2) contrast(1.05); -webkit-mask-image: linear-gradient(180deg, transparent 0%, #000 36%, #000 72%, transparent 100%); mask-image: linear-gradient(180deg, transparent 0%, #000 36%, #000 72%, transparent 100%)">
  <div aria-hidden="true" style="position: absolute; left: 0; right: 0; top: 880px; height: 1564px; background: linear-gradient(90deg, rgba(2,27,14,.7) 0%, rgba(2,27,14,0) 22%, rgba(2,27,14,0) 78%, rgba(2,27,14,.7) 100%)"></div>

  <!-- neon light trails -->
  {bg}

  <!-- partner logo row -->
  <div style="position: absolute; left: 150px; right: 150px; top: 150px; display: flex; align-items: center; justify-content: center; gap: 56px">
    <div style="display: flex; align-items: center; gap: 34px">
      <img src="{SEAL1}" alt="NUTECH seal" style="width: 250px; height: 250px; border-radius: 50%; background: #fff; padding: 8px; box-sizing: border-box; box-shadow: 0 0 0 5px rgba(255,255,255,.35)">
      <div style="font-size: 44px; font-weight: 600; line-height: 1.15; letter-spacing: .02em">NATIONAL UNIVERSITY<br>OF TECHNOLOGY<br><span style="font-size: 60px; font-weight: 800">NUTECH</span></div>
    </div>
    {DIV}
    <img src="{SEAL2}" alt="NUTECH Accessibility and Inclusion Society seal" style="width: 250px; height: 250px; border-radius: 50%; object-fit: cover; box-shadow: 0 0 0 5px rgba(255,255,255,.35)">
    {DIV}
    <img src="{NEXW}" alt="NexAura" style="height: 100px">
    {DIV}
    <div style="display: flex; flex-direction: column; align-items: center; gap: 10px">
      {CZ}
      <div style="font-size: 52px; font-weight: 600; letter-spacing: .06em">COHORT <span style="color: #FF2E45">ZERO</span></div>
    </div>
  </div>

  <!-- hero trophy -->
  {trophy}

  <!-- title -->
  <div style="position: absolute; left: 100px; right: 100px; top: 2040px; text-align: center; font-weight: 900; font-size: 320px; line-height: .98; letter-spacing: -0.01em; text-transform: uppercase">
    <div style="{SILVER_TXT}">Impact</div>
    <div style="{SILVER_TXT}">Innovators</div>
    <div><span style="display: inline-block; {SILVER_TXT}">Cup</span> <span style="display: inline-block; {GREEN_TXT}">2026</span></div>
  </div>

  <!-- tagline pill -->
  <div style="position: absolute; left: 150px; right: 150px; top: 3060px; display: flex; justify-content: center">
    <div style="padding: 46px 120px; border-radius: 999px; border: 7px solid #4DFF7E; background: rgba(2,30,14,.78); box-shadow: 0 0 30px rgba(77,255,126,.9), 0 0 120px rgba(77,255,126,.42), inset 0 0 50px rgba(77,255,126,.22); font-size: 128px; font-weight: 700; font-style: italic; line-height: 1; white-space: nowrap">Build tech that <span style="color: #6BFF4A">changes lives.</span></div>
  </div>

  <!-- theme -->
  <div style="position: absolute; left: 150px; right: 150px; top: 3420px; text-align: center">
    <div style="display: flex; align-items: center; gap: 50px">{RULE_L}<div style="font-size: 80px; font-weight: 600; letter-spacing: .55em; padding-left: .55em">THEME</div>{RULE_R}</div>
    <div style="margin-top: 36px; font-size: 104px; font-weight: 600; line-height: 1.1">Technology for Accessibility &amp; Health</div>
  </div>

  <!-- tracks -->
  <div style="position: absolute; left: 150px; right: 150px; top: 3790px; display: flex; align-items: stretch; gap: 80px">
    <div style="{CARD}">
      {icon(I_ACC,170)}
      <div style="margin-top: 28px; font-size: 64px; font-weight: 700; letter-spacing: .14em; color: #8DFFA8">TRACK 01</div>
      <div style="margin-top: 6px; font-size: 90px; font-weight: 800; line-height: 1.05">Accessibility Tech</div>
      <div style="margin-top: 20px; font-size: 50px; font-weight: 500; line-height: 1.3; color: #CDEBD6">Tools that remove barriers for persons with special abilities</div>
    </div>
    <div style="width: 5px; background: linear-gradient(180deg, transparent, rgba(110,255,150,.8), transparent); flex: none"></div>
    <div style="{CARD}">
      {icon(I_HEART,170)}
      <div style="margin-top: 28px; font-size: 64px; font-weight: 700; letter-spacing: .14em; color: #8DFFA8">TRACK 02</div>
      <div style="margin-top: 6px; font-size: 90px; font-weight: 800; line-height: 1.05">HealthTech</div>
      <div style="margin-top: 20px; font-size: 50px; font-weight: 500; line-height: 1.3; color: #CDEBD6">Ideas that improve health, care and wellbeing</div>
    </div>
  </div>

  <!-- date + venue -->
  <div style="position: absolute; left: 150px; right: 150px; top: 4500px; display: flex; align-items: center">
    <div style="flex: 1; display: flex; align-items: center; justify-content: center; gap: 50px">{icon(I_CAL,190)}<div style="font-size: 100px; font-weight: 700; line-height: 1.1">16–17<br>Dec 2026</div></div>
    <div style="width: 5px; height: 240px; background: linear-gradient(180deg, transparent, rgba(255,255,255,.8), transparent); flex: none"></div>
    <div style="flex: 1; display: flex; align-items: center; justify-content: center; gap: 50px">{icon(I_PIN,190)}<div style="font-size: 100px; font-weight: 700; line-height: 1.1">NUTECH<br>Islamabad</div></div>
  </div>
  <div style="position: absolute; left: 150px; right: 150px; top: 4790px; text-align: center; font-size: 46px; font-weight: 600; color: #BFE8CC">Day 1 · Wed 16 Dec · <span style="color: #fff">Project Display</span>&#160;&#160;&#160;<span style="color: #4DFF7E">|</span>&#160;&#160;&#160;Day 2 · Thu 17 Dec · <span style="color: #fff">Grand Finale &amp; Awards</span></div>

  <!-- prize -->
  <div style="position: absolute; left: 150px; right: 150px; top: 4940px; height: 760px; border-radius: 150px; padding: 7px; box-sizing: border-box; background: linear-gradient(90deg, #7a5a12, #FFE08A 25%, #C8901E 50%, #FFE9A8 75%, #8a6414); box-shadow: 0 0 60px rgba(255,190,60,.45), 0 0 160px rgba(255,170,40,.22)">
    <div style="position: relative; height: 100%; border-radius: 143px; background: radial-gradient(900px 700px at 22% 50%, #3A2805 0%, #100C04 60%, #070502 100%); display: flex; align-items: center">
      <div style="position: relative; width: 760px; height: 100%; flex: none">{gtrophy}</div>
      <div style="flex: 1; padding-right: 80px; text-align: center">
        <div style="font-size: 92px; font-weight: 700; line-height: 1.1">Top 3 Teams Win</div>
        <div style="white-space: nowrap; line-height: 1"><span style="font-size: 250px; font-weight: 900; letter-spacing: -0.02em; {GOLD_TXT}">100,000</span> <span style="font-size: 140px; font-weight: 900; {GOLD_TXT}">PKR</span></div>
        <div style="font-size: 92px; font-weight: 600; line-height: 1.1">in API Credits</div>
        <div style="margin-top: 30px; font-size: 58px; font-weight: 700; color: #F3E3B5"><span style="color: #FFD45E">1st</span> 50,000 &#160;·&#160; <span style="color: #FFD45E">2nd</span> 30,000 &#160;·&#160; <span style="color: #FFD45E">3rd</span> 20,000</div>
        <div style="margin-top: 28px; display: flex; align-items: center; justify-content: center; gap: 24px; font-size: 46px; font-weight: 600; color: #D9C792">powered by <img src="{NEXW}" alt="NexAura" style="height: 66px"></div>
      </div>
    </div>
  </div>

  <!-- certificates + judging -->
  <div style="position: absolute; left: 150px; right: 150px; top: 5770px; display: flex; align-items: center; gap: 50px">{RULE_L}<div style="font-size: 70px; font-weight: 600; white-space: nowrap">+ Certificates for All Presenters</div>{RULE_R}</div>
  <div style="position: absolute; left: 150px; right: 150px; top: 5880px; text-align: center; font-size: 50px; font-weight: 600; color: #BFE8CC">Judged on <span style="color: #fff">Impact · Innovation · Usability · Feasibility</span></div>

  <!-- summit + closing -->
  <div style="position: absolute; left: 150px; right: 150px; top: 6000px; text-align: center; font-style: italic; font-weight: 800; font-size: 126px; line-height: 1.1">
    <div style="display: flex; align-items: center; gap: 40px">{RULE_L}<div style="white-space: nowrap">Accessibility &amp; Inclusion</div>{RULE_R}</div>
    <div>Summit <span style="color: #6BFF4A">2026</span></div>
  </div>
  <div style="position: absolute; left: 150px; right: 150px; top: 6320px; text-align: center; font-style: italic; font-weight: 600; font-size: 88px">Access for All, <span style="color: #6BFF4A">Inclusion Always.</span></div>
  <div style="position: absolute; left: 200px; right: 200px; top: 6470px; text-align: center; font-size: 38px; font-weight: 500; line-height: 1.35; color: #9CCBAA">Organised by NUTECH Accessibility &amp; Inclusion Society · Supported by Office of Student Affairs (OSA), NUTECH · Industry Sponsor NexAura · Media Partner &amp; Collaborator Cohort Zero</div>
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
open(OUT,'w').write(html)
print(len(html))
