import math, os, sys, json
OUT = sys.argv[1] if len(sys.argv) > 1 else '/tmp/claude-0/s/027790495883/scratchpad/amb/dc'
os.makedirs(OUT, exist_ok=True)
W, H = 2160, 2700
RED = '#FF2E45'; RED2 = '#C8102E'

FONTS = ('<link rel="preconnect" href="https://fonts.googleapis.com">'
         '<link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,400..900;1,400..900&amp;family=Instrument+Serif:ital@0;1&amp;display=swap" rel="stylesheet">')

CHROME = ('background: linear-gradient(180deg, #ffffff 0%, #f3f4f6 40%, #9aa0a8 54%, #e9ebee 68%, #ffffff 100%); '
          '-webkit-background-clip: text; background-clip: text; color: transparent')
REDTXT = ('background: linear-gradient(180deg, #FF9AA4 0%, #FF3A50 42%, #D3112C 100%); '
          '-webkit-background-clip: text; background-clip: text; color: transparent')
GOLD = ('background: linear-gradient(180deg, #FFF3C4 0%, #F2C860 38%, #B9822A 58%, #F7D98A 78%, #C8913A 100%); '
        '-webkit-background-clip: text; background-clip: text; color: transparent')


def icon(paths, size, color='#FFFFFF', sw=1.7):
    return (f'<svg aria-hidden="true" width="{size}" height="{size}" viewBox="0 0 24 24" fill="none" stroke="{color}" '
            f'stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round" style="flex: none">{paths}</svg>')

I_AWARD = '<path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/>'
I_MEGA = '<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>'
I_USERS = '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>'
I_TICKET = '<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/>'
I_COMPASS = '<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z"/>'
I_CROWN = '<path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"/><path d="M5 21h14"/>'
I_ROCKET = '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>'
I_CAP = '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>'

PERKS = [
    (I_ROCKET, 'Real leadership experience', 'Plan, pitch and run initiatives that matter'),
    (I_MEGA, 'Lead Cohort Zero on your campus', 'Bring our sessions and events to your university'),
    (I_USERS, 'Network with founders & builders', 'Meet speakers and builders from across Pakistan'),
    (I_TICKET, 'Priority access', 'First seats at flagship sessions, panels and workshops'),
    (I_COMPASS, 'Mentorship from the core team', 'Direct guidance as you grow'),
]
MED_D = 'radial-gradient(circle at 35% 30%, rgba(255,90,110,.55) 0%, rgba(200,16,46,.35) 45%, rgba(200,16,46,.06) 75%); box-shadow: 0 0 0 2px rgba(255,80,100,.55) inset, 0 0 40px rgba(255,46,69,.35)'
MED_L = 'radial-gradient(circle at 35% 30%, #FFFFFF 0%, #FFE9EC 60%, #FFD3D9 100%); box-shadow: 0 0 0 2px rgba(200,16,46,.35) inset, 0 14px 30px rgba(200,16,46,.18)'
PATH = [('01', 'Campus Ambassador'), ('02', 'Campus Director'), ('03', 'Regional Lead')]


def page(title, body, bg):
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
{FONTS}
<style>
body{{margin:0}}
a{{color:{RED}}}a:hover{{color:#fff}}
</style>
</helmet>
<div style="width: {W}px; height: {H}px; position: relative; overflow: hidden; background: {bg}; font-family: 'Montserrat', sans-serif; color: #FFFFFF">
{body}
</div>
</x-dc>
</body>
</html>
'''


def ring_svg(size, r=430, sw=118, glow=True, dot=True, uid='a', glow_op=.55, shadow_op=.55):
    c = size / 2
    circ = 2 * math.pi * r
    arc = circ * 291 / 360
    dash = f'{arc:.1f} {circ:.1f}'
    rot = f'rotate(-105 {c} {c})'
    out = [f'<svg aria-hidden="true" width="{size}" height="{size}" viewBox="0 0 {size} {size}" style="position: absolute; left: 0; top: 0; overflow: visible">'
           '<defs>'
           f'<linearGradient id="rg{uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF8F9C"/><stop offset=".3" stop-color="#FF3049"/><stop offset=".68" stop-color="#C8102E"/><stop offset="1" stop-color="#5E0012"/></linearGradient>'
           f'<radialGradient id="dg{uid}" cx=".36" cy=".32" r=".75"><stop offset="0" stop-color="#FFC2C9"/><stop offset=".28" stop-color="#FF3A50"/><stop offset=".75" stop-color="#B00D27"/><stop offset="1" stop-color="#5E0012"/></radialGradient>'
           f'<filter id="gb{uid}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="46"/></filter>'
           f'<filter id="gs{uid}" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="5"/></filter>'
           '</defs>']
    if glow:
        out.append(f'<circle cx="{c}" cy="{c}" r="{r}" fill="none" stroke="#FF2E45" stroke-opacity="{glow_op}" stroke-width="{sw+40}" stroke-linecap="round" stroke-dasharray="{dash}" transform="{rot}" filter="url(#gb{uid})"/>')
    # drop shadow under ring for depth
    out.append(f'<circle cx="{c+10}" cy="{c+26}" r="{r}" fill="none" stroke="#000" stroke-opacity="{shadow_op}" stroke-width="{sw}" stroke-linecap="round" stroke-dasharray="{dash}" transform="rotate(-105 {c+10} {c+26})" filter="url(#gs{uid})"/>')
    out.append(f'<circle cx="{c}" cy="{c}" r="{r}" fill="none" stroke="url(#rg{uid})" stroke-width="{sw}" stroke-linecap="round" stroke-dasharray="{dash}" transform="{rot}"/>')
    # bevel highlights
    rin = r - sw * 0.30
    ci = 2 * math.pi * rin
    out.append(f'<circle cx="{c}" cy="{c}" r="{rin:.1f}" fill="none" stroke="#FFFFFF" stroke-opacity=".38" stroke-width="{sw*0.12:.0f}" stroke-linecap="round" stroke-dasharray="{ci*0.46:.1f} {ci:.1f}" transform="rotate(-100 {c} {c})" filter="url(#gs{uid})"/>')
    rout = r + sw * 0.36
    co = 2 * math.pi * rout
    out.append(f'<circle cx="{c}" cy="{c}" r="{rout:.1f}" fill="none" stroke="#3A0008" stroke-opacity=".55" stroke-width="{sw*0.1:.0f}" stroke-linecap="round" stroke-dasharray="{co*0.5:.1f} {co:.1f}" transform="rotate(20 {c} {c})"/>')
    if dot:
        dr = sw * 0.95
        out.append(f'<circle cx="{c}" cy="{c}" r="{dr*1.6:.0f}" fill="#FF2E45" fill-opacity=".45" filter="url(#gb{uid})"/>')
        out.append(f'<circle cx="{c}" cy="{c}" r="{dr:.0f}" fill="url(#dg{uid})"/>')
    out.append('</svg>')
    return ''.join(out)


def avatar(size, stroke='#C8102E'):
    return (f'<svg aria-hidden="true" width="{size}" height="{size}" viewBox="0 0 100 100" style="flex: none">'
            '<defs><linearGradient id="av" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A2A33"/><stop offset="1" stop-color="#0E0E13"/></linearGradient>'
            '<clipPath id="avc"><circle cx="50" cy="50" r="46"/></clipPath></defs>'
            '<circle cx="50" cy="50" r="46" fill="url(#av)"/>'
            '<g clip-path="url(#avc)" fill="#5A5A66"><circle cx="50" cy="40" r="17"/><path d="M14 98c2-22 17-34 36-34s34 12 36 34z"/></g>'
            f'<circle cx="50" cy="50" r="47" fill="none" stroke="{stroke}" stroke-width="3"/></svg>')


def id_card(w, uni_line='Your university', shadow='0 60px 120px rgba(0,0,0,.65)'):
    h = int(w * 1.42)
    bars = ''.join(f'<rect x="{x}" y="0" width="{wd}" height="60" fill="#111"/>' for x, wd in
                   [(0, 4), (7, 2), (12, 6), (21, 2), (26, 3), (32, 6), (41, 2), (46, 4), (53, 2), (58, 6), (67, 3), (73, 2), (78, 5), (86, 2), (91, 4), (98, 6), (107, 2), (112, 3), (118, 6), (127, 2), (132, 4), (139, 2), (144, 6), (153, 3), (159, 2), (164, 5)])
    return f'''<div style="position: relative; width: {w}px; height: {h}px; border-radius: 34px; overflow: hidden; background: linear-gradient(165deg, #FFFFFF 0%, #F4F4F2 60%, #E7E6E3 100%); box-shadow: {shadow}, 0 0 0 2px rgba(255,255,255,.6) inset">
  <div style="height: {int(h*0.2)}px; background: linear-gradient(135deg, #FF3A50 0%, #C8102E 55%, #8C0A20 100%); display: flex; align-items: center; justify-content: center">
    <img src="{{LOCKUP_WHITE}}" alt="Cohort Zero" style="width: {int(w*0.68)}px">
  </div>
  <div style="position: absolute; left: 50%; top: {int(h*0.2)-14}px; transform: translateX(-50%); width: 120px; height: 26px; border-radius: 13px; background: #D7D6D2; box-shadow: inset 0 3px 6px rgba(0,0,0,.25)"></div>
  <div style="display: flex; flex-direction: column; align-items: center; padding-top: {int(h*0.06)}px; gap: {int(h*0.022)}px">
    {avatar(int(w*0.4))}
    <div style="font-family: 'Instrument Serif', serif; font-size: {int(w*0.13)}px; line-height: 1; color: #111">Your name</div>
    <div style="background: #0B0B0F; color: #fff; font-weight: 800; font-size: {int(w*0.05)}px; letter-spacing: .16em; padding: {int(w*0.022)}px {int(w*0.05)}px; border-radius: 999px; white-space: nowrap">CAMPUS AMBASSADOR</div>
    <div style="font-weight: 600; font-size: {int(w*0.046)}px; color: #6B6B74">{uni_line}</div>
    <svg aria-hidden="true" width="{int(w*0.5)}" height="{int(w*0.1)}" viewBox="0 0 170 60" preserveAspectRatio="none" style="margin-top: {int(h*0.01)}px">{bars}</svg>
  </div>
  <div style="position: absolute; inset: 0; background: linear-gradient(115deg, rgba(255,255,255,0) 30%, rgba(255,255,255,.55) 42%, rgba(255,255,255,0) 52%); pointer-events: none"></div>
</div>'''


def lanyard(length, width=86):
    words = ' '.join(['COHORT ZERO'] * 8)
    return f'''<div style="width: {width}px; height: {length}px; background: linear-gradient(90deg, #8C0A20 0%, #E3172F 30%, #FF3A50 50%, #E3172F 70%, #8C0A20 100%); box-shadow: 0 20px 40px rgba(0,0,0,.5); display: flex; align-items: center; justify-content: center; overflow: hidden">
  <div style="width: 3px; height: 100%; background: rgba(255,255,255,.35); margin: 0 22px"></div><div style="width: 3px; height: 100%; background: rgba(255,255,255,.35); margin: 0 22px"></div>
</div>'''


def perk_rows(fs_t=48, fs_s=32, med=108, gap=36, color=RED, sub='#A6A6B0', title='#FFFFFF', light=False):
    rows = []
    for ic, t, s in PERKS:
        rows.append(f'''<div style="display: flex; align-items: center; gap: 40px">
      <div style="width: {med}px; height: {med}px; border-radius: 50%; flex: none; display: flex; align-items: center; justify-content: center; background: {MED_L if light else MED_D}">{icon(ic, int(med*0.5), '#C8102E' if light else '#FFFFFF', 1.7)}</div>
      <div style="display: flex; flex-direction: column; gap: 8px">
        <div style="font-weight: 700; font-size: {fs_t}px; line-height: 1.1; white-space: nowrap; color: {title}">{t}</div>
        <div style="font-weight: 500; font-size: {fs_s}px; line-height: 1.25; color: {sub}; white-space: nowrap">{s}</div>
      </div>
    </div>''')
    return f'<div style="display: flex; flex-direction: column; gap: {gap}px">' + ''.join(rows) + '</div>'


def path_track(width, accent=RED, label_color='#FFFFFF', num_color=None, line='rgba(255,60,80,.9)', dim='#A6A6B0', title='YOUR GROWTH PATH', base='rgba(255,255,255,.25)', halo='rgba(255,255,255,.06)'):
    num_color = num_color or accent
    nodes = []
    for i, (n, lab) in enumerate(PATH):
        last = i == len(PATH) - 1
        size = 74 if last else 56
        nodes.append(f'''<div style="display: flex; flex-direction: column; align-items: center; gap: 22px; width: 520px">
        <div style="font-weight: 800; font-size: 34px; letter-spacing: .22em; color: {num_color}">STEP {n}</div>
        <div style="height: 74px; display: flex; align-items: center; justify-content: center; position: relative; z-index: 1"><div style="width: {size}px; height: {size}px; border-radius: 50%; background: radial-gradient(circle at 38% 32%, #FFFFFF 0%, {accent} 38%, rgba(0,0,0,.35) 100%); box-shadow: 0 0 0 10px {halo}, 0 0 50px {accent}"></div></div>
        <div style="font-weight: {800 if last else 700}; font-size: 50px; white-space: nowrap; color: {label_color}">{lab}</div>
      </div>''')
    return f'''<div style="position: relative; width: {width}px">
    <div style="display: flex; align-items: center; gap: 30px; margin-bottom: 26px"><div style="font-weight: 800; font-size: 36px; letter-spacing: .3em; color: {accent}">{title}</div><div style="flex: 1; height: 2px; background: linear-gradient(90deg, {accent}, transparent)"></div></div>
    <div style="position: relative; display: flex; justify-content: space-between">
      <div style="position: absolute; left: 260px; right: 260px; top: {34+22+34}px; height: 6px; border-radius: 3px; background: linear-gradient(90deg, {base}, {line}); box-shadow: 0 0 24px {accent}"></div>
      {''.join(nodes)}
    </div>
  </div>'''


# ---------------- Variant A: Crimson Ring ----------------
def variant_a():
    bg = ('radial-gradient(1300px 1100px at 88% 6%, rgba(200,16,46,.55) 0%, rgba(200,16,46,0) 70%), '
          'radial-gradient(1200px 900px at 78% 58%, rgba(120,8,28,.55) 0%, rgba(120,8,28,0) 70%), '
          'linear-gradient(180deg, #0B0709 0%, #070608 55%, #0A0507 100%)')
    ring_size = 1180
    body = f'''
  <svg aria-hidden="true" width="{W}" height="{H}" viewBox="0 0 {W} {H}" style="position: absolute; left: 0; top: 0">
    <defs><filter id="bl" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2"/></filter>
    <pattern id="dots" width="44" height="44" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="2" fill="#FFFFFF" fill-opacity=".07"/></pattern>
    <linearGradient id="fade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <mask id="dm"><rect width="{W}" height="{H}" fill="url(#fade)"/></mask></defs>
    <rect x="0" y="980" width="{W}" height="1150" fill="url(#dots)" mask="url(#dm)"/>
    <circle cx="-260" cy="1650" r="1020" fill="none" stroke="#FFFFFF" stroke-opacity=".05" stroke-width="140"/>
    <circle cx="-260" cy="1650" r="1240" fill="none" stroke="#FF2E45" stroke-opacity=".12" stroke-width="3"/>
    <path d="M 1150 0 L 2160 700" stroke="#FF6070" stroke-opacity=".25" stroke-width="3" filter="url(#bl)"/>
    <path d="M 1450 0 L 2160 470" stroke="#FF6070" stroke-opacity=".18" stroke-width="2" filter="url(#bl)"/>
  </svg>

  <div style="position: absolute; left: 130px; top: 120px; right: 130px; display: flex; align-items: center; justify-content: space-between">
    <img src="{{LOCKUP}}" alt="Cohort Zero" style="height: 108px">
    <div style="display: flex; align-items: center; gap: 20px; padding: 24px 46px; border-radius: 999px; background: linear-gradient(135deg, #FF3A50, #B00D27); box-shadow: 0 0 60px rgba(255,46,69,.55); font-weight: 800; font-size: 38px; letter-spacing: .2em"><span style="width: 20px; height: 20px; border-radius: 50%; background: #fff; box-shadow: 0 0 18px #fff"></span>NOW RECRUITING</div>
  </div>

  <div style="position: absolute; left: 122px; top: 330px; width: 1960px">
    <div style="font-weight: 900; font-size: 330px; line-height: .86; letter-spacing: -.02em; {CHROME}; filter: drop-shadow(0 14px 24px rgba(0,0,0,.6))">CAMPUS</div>
    <div style="font-family: 'Instrument Serif', serif; font-style: italic; font-size: 360px; line-height: .9; margin-top: -40px; margin-left: 90px; {REDTXT}; filter: drop-shadow(0 0 50px rgba(255,46,69,.45))">Ambassador<span style="-webkit-text-fill-color: #fff">.</span></div>
    <div style="display: flex; align-items: center; gap: 28px; margin-top: 26px; margin-left: 8px; font-weight: 700; font-size: 44px; letter-spacing: .34em; color: #E9E9EE; white-space: nowrap">
      <span>PROGRAM</span><span style="width: 14px; height: 14px; border-radius: 50%; background: {RED}; box-shadow: 0 0 16px {RED}"></span><span style="color: #A6A6B0">UNIVERSITIES ACROSS PAKISTAN</span>
    </div>
  </div>

  <div style="position: absolute; left: {1668 - ring_size//2}px; top: {1560 - ring_size//2}px; width: {ring_size}px; height: {ring_size}px">
    {ring_svg(ring_size, r=432, sw=116, dot=False, uid='a')}
  </div>
  <div style="position: absolute; left: {1668-43}px; top: 1000px; -webkit-mask-image: linear-gradient(180deg, transparent 0%, #000 55%); mask-image: linear-gradient(180deg, transparent 0%, #000 55%)">{lanyard(190)}</div>
  <div style="position: absolute; left: {1668-250}px; top: 1160px; transform: rotate(5deg); transform-origin: 50% 0">{id_card(500)}</div>

  <div style="position: absolute; left: 130px; top: 1080px; width: 1180px">
    <div style="font-weight: 700; font-size: 64px; line-height: 1.12; margin-bottom: 54px">Be the <span style="font-family: 'Instrument Serif', serif; font-style: italic; font-weight: 400; font-size: 84px; color: {RED}">face</span> of Cohort Zero<br>on your campus.</div>
    {perk_rows()}
  </div>

  <div style="position: absolute; left: 130px; top: 2060px">{path_track(1900)}</div>

  <div style="position: absolute; left: 130px; top: 2405px; width: 1900px; height: 165px; border-radius: 999px; background: linear-gradient(90deg, #FF3A50 0%, #C8102E 60%, #8C0A20 100%); box-shadow: 0 0 80px rgba(255,46,69,.5), inset 0 2px 0 rgba(255,255,255,.35); display: flex; align-items: center; justify-content: space-between; padding: 0 70px; box-sizing: border-box">
    <div style="font-weight: 900; font-size: 92px; letter-spacing: .02em">APPLY NOW</div>
    <div style="display: flex; flex-direction: column; align-items: flex-end; gap: 6px"><div style="font-weight: 700; font-size: 44px">Link in bio</div><div style="font-weight: 600; font-size: 32px; color: rgba(255,255,255,.8)">Open to students of every university</div></div>
  </div>

  <div style="position: absolute; left: 130px; right: 130px; top: 2622px; display: flex; justify-content: space-between; font-weight: 700; font-size: 28px; letter-spacing: .2em; color: #8A8A93; white-space: nowrap">
    <span>@COHORT_ZERO · COHORTZERO.CO@GMAIL.COM</span><span>ZERO <span style="color: {RED}">TO</span> ONE</span>
  </div>
'''
    return page('Cohort Zero · Campus Ambassador Program · Crimson Ring', body, bg)


# ---------------- Variant B: Gold Medal ----------------
def medal(size):
    s = size
    leaves = []
    for side in (-1, 1):
        for k in range(15):
            t = math.radians(222 - k * 10.5)
            R = 430
            cx = 500 - side * R * math.cos(t); cy = 520 + R * math.sin(t)
            ang = math.degrees(t) + 90
            rot = (-ang if side == 1 else ang) + 38 * side
            leaves.append(f'<ellipse cx="{cx:.0f}" cy="{cy:.0f}" rx="56" ry="21" transform="rotate({rot:.0f} {cx:.0f} {cy:.0f})" fill="url(#gH)"/>')
    stems = ''
    for side in (-1, 1):
        pts = []
        for k in range(0, 61):
            t = math.radians(225 - k * 2.5)
            pts.append(f'{500 - side*430*math.cos(t):.0f} {520 + 430*math.sin(t):.0f}')
        stems += f'<path d="M {" L ".join(pts)}" fill="none" stroke="url(#gH)" stroke-width="9" stroke-linecap="round"/>'
    return f'''<svg aria-hidden="true" width="{s}" height="{s}" viewBox="0 0 1000 1000" style="flex: none; overflow: visible">
  <defs>
    <linearGradient id="gH" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7a4d06"/><stop offset=".22" stop-color="#FFE7A0"/><stop offset=".42" stop-color="#D99A26"/><stop offset=".6" stop-color="#FFF4C8"/><stop offset=".8" stop-color="#A86C10"/><stop offset="1" stop-color="#F4C65A"/></linearGradient>
    <radialGradient id="en" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#FF5468"/><stop offset=".55" stop-color="#C8102E"/><stop offset="1" stop-color="#5E0012"/></radialGradient>
    <radialGradient id="halo"><stop offset="0" stop-color="#FFD873" stop-opacity=".45"/><stop offset=".5" stop-color="#FF2E45" stop-opacity=".18"/><stop offset="1" stop-color="#FF2E45" stop-opacity="0"/></radialGradient>
    <filter id="mb" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="8"/></filter>
  </defs>
  <circle cx="500" cy="500" r="560" fill="url(#halo)"/>
  {stems}
  {''.join(leaves)}
  <circle cx="508" cy="520" r="318" fill="#000" opacity=".5" filter="url(#mb)"/>
  <circle cx="500" cy="500" r="318" fill="url(#gH)"/>
  <circle cx="500" cy="500" r="282" fill="#2a1a04"/>
  <circle cx="500" cy="500" r="272" fill="url(#en)"/>
  <circle cx="500" cy="500" r="246" fill="none" stroke="url(#gH)" stroke-width="6" stroke-dasharray="4 14"/>
  <circle cx="500" cy="500" r="150" fill="none" stroke="#FFFFFF" stroke-width="44" stroke-linecap="round" stroke-dasharray="{2*math.pi*150*291/360:.1f} {2*math.pi*150:.1f}" transform="rotate(-105 500 500)"/>
  <circle cx="500" cy="500" r="34" fill="#FFFFFF"/>
  <path d="M 230 300 A 330 330 0 0 1 770 300" fill="none" stroke="#FFF8DC" stroke-opacity=".35" stroke-width="10" stroke-linecap="round"/>
</svg>'''


def ribbon_banner(text, w):
    return f'''<div style="position: relative; width: {w}px; height: 150px; display: flex; align-items: center; justify-content: center">
    <svg aria-hidden="true" width="{w}" height="150" viewBox="0 0 {w} 150" style="position: absolute; left: 0; top: 0; overflow: visible">
      <defs><linearGradient id="rbn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF3A50"/><stop offset="1" stop-color="#9C0B24"/></linearGradient>
      <linearGradient id="gE" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#B9822A"/><stop offset=".5" stop-color="#FFF0B8"/><stop offset="1" stop-color="#B9822A"/></linearGradient></defs>
      <path d="M 0 40 L 120 40 L 120 150 L 0 150 L 50 95 Z" fill="#6E0618"/>
      <path d="M {w} 40 L {w-120} 40 L {w-120} 150 L {w} 150 L {w-50} 95 Z" fill="#6E0618"/>
      <rect x="70" y="0" width="{w-140}" height="130" fill="url(#rbn)"/>
      <rect x="70" y="10" width="{w-140}" height="4" fill="url(#gE)"/><rect x="70" y="116" width="{w-140}" height="4" fill="url(#gE)"/>
    </svg>
    <div style="position: relative; margin-top: -20px; font-weight: 900; font-size: 64px; letter-spacing: .24em; padding-left: .24em; white-space: nowrap; color: #fff; text-shadow: 0 4px 10px rgba(0,0,0,.4)">{text}</div>
  </div>'''


def variant_b():
    bg = ('radial-gradient(1200px 900px at 50% 22%, rgba(150,10,30,.55) 0%, rgba(150,10,30,0) 70%), '
          'radial-gradient(900px 700px at 50% 100%, rgba(120,80,10,.25) 0%, rgba(120,80,10,0) 70%), '
          'linear-gradient(180deg, #0C0708 0%, #060506 100%)')
    gold_line = 'linear-gradient(90deg, rgba(242,200,96,0), #F2C860 50%, rgba(242,200,96,0))'
    cells = []
    perks6 = PERKS + [(I_CROWN, 'Grow to Regional Lead', 'Top ambassadors step up to lead a whole region')]
    for i, (ic, t, s) in enumerate(perks6):
        cells.append(f'''<div style="display: flex; flex-direction: column; align-items: center; text-align: center; gap: 22px; padding: 0 30px">
        <div style="width: 150px; height: 150px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: radial-gradient(circle at 35% 30%, rgba(255,220,130,.28), rgba(185,130,42,.08) 70%); box-shadow: 0 0 0 3px rgba(242,200,96,.7) inset, 0 0 50px rgba(242,200,96,.2)">{icon(ic, 76, '#F7D98A', 1.6)}</div>
        <div style="font-weight: 800; font-size: 46px; line-height: 1.12; min-height: 103px; display: flex; align-items: center">{t}</div>
        <div style="font-weight: 500; font-size: 32px; line-height: 1.3; color: #B4AFA6">{s}</div>
      </div>''')
    grid = f'''<div style="display: grid; grid-template-columns: 1fr 1px 1fr 1px 1fr; row-gap: 70px; align-items: start">
      {cells[0]}<div style="height: 100%; background: linear-gradient(180deg, transparent, rgba(242,200,96,.45), transparent)"></div>{cells[1]}<div style="height: 100%; background: linear-gradient(180deg, transparent, rgba(242,200,96,.45), transparent)"></div>{cells[2]}
      {cells[3]}<div style="height: 100%; background: linear-gradient(180deg, transparent, rgba(242,200,96,.45), transparent)"></div>{cells[4]}<div style="height: 100%; background: linear-gradient(180deg, transparent, rgba(242,200,96,.45), transparent)"></div>{cells[5]}
    </div>'''
    body = f'''
  <svg aria-hidden="true" width="{W}" height="{H}" viewBox="0 0 {W} {H}" style="position: absolute; left: 0; top: 0">
    <defs><linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE7A0" stop-opacity=".22"/><stop offset="1" stop-color="#FFE7A0" stop-opacity="0"/></linearGradient></defs>
    <path d="M 1080 -50 L 560 1100 L 1600 1100 Z" fill="url(#beam)"/>
    <circle cx="1080" cy="700" r="1150" fill="none" stroke="#F2C860" stroke-opacity=".08" stroke-width="2"/>
    <circle cx="1080" cy="700" r="1300" fill="none" stroke="#F2C860" stroke-opacity=".05" stroke-width="2"/>
  </svg>

  <div style="position: absolute; left: 0; right: 0; top: 0; bottom: 0; display: flex; flex-direction: column; align-items: center; padding: 110px 120px 90px; box-sizing: border-box">
    <img src="{{LOCKUP}}" alt="Cohort Zero" style="height: 100px">
    <div style="margin-top: 40px; position: relative; display: flex; flex-direction: column; align-items: center">
      {medal(640)}
      <div style="margin-top: -110px">{ribbon_banner('NOW RECRUITING', 1180)}</div>
    </div>
    <div style="margin-top: 54px; font-family: 'Instrument Serif', serif; font-style: italic; font-size: 120px; line-height: 1; color: #fff">Become a</div>
    <div style="font-weight: 900; font-size: 150px; line-height: .95; letter-spacing: -.01em; {GOLD}; filter: drop-shadow(0 10px 20px rgba(0,0,0,.6)); white-space: nowrap">CAMPUS AMBASSADOR</div>
    <div style="display: flex; align-items: center; gap: 30px; margin-top: 30px; font-weight: 700; font-size: 42px; letter-spacing: .32em; color: #E9E2D2; white-space: nowrap"><div style="width: 160px; height: 2px; background: {gold_line}"></div>LEAD · BUILD · REPRESENT<div style="width: 160px; height: 2px; background: {gold_line}"></div></div>
    <div style="margin-top: 90px; width: 100%">{grid}</div>
    <div style="flex: 1"></div>
    <div style="display: flex; align-items: center; gap: 46px">
      <div style="padding: 38px 110px; border-radius: 999px; background: linear-gradient(180deg, #FFF0B8 0%, #F2C860 40%, #B9822A 100%); color: #1A1006; font-weight: 900; font-size: 84px; letter-spacing: .04em; box-shadow: 0 0 80px rgba(242,200,96,.35), inset 0 2px 0 rgba(255,255,255,.7)">APPLY NOW</div>
      <div style="display: flex; flex-direction: column; gap: 8px"><div style="font-weight: 800; font-size: 50px">Link in bio</div><div style="font-weight: 600; font-size: 34px; color: #B4AFA6">Open to students of every university</div></div>
    </div>
    <div style="margin-top: 60px; font-weight: 700; font-size: 27px; letter-spacing: .2em; color: #8A8A93; white-space: nowrap">THE FASTEST-GROWING ECOSYSTEM OF FOUNDERS &amp; BUILDERS IN PAKISTAN</div>
  </div>
'''
    return page('Cohort Zero · Campus Ambassador Program · Gold Medal', body, bg)


# ---------------- Variant C: Red Edition ----------------
def variant_c():
    bg = ('radial-gradient(1400px 1200px at 85% 10%, #FF3A50 0%, rgba(255,58,80,0) 60%), '
          'linear-gradient(160deg, #E0142F 0%, #B30C27 45%, #6A0618 100%)')
    rows = []
    for i, (ic, t, s) in enumerate(PERKS):
        rows.append(f'''<div style="display: flex; align-items: baseline; gap: 40px; padding: 22px 0; border-top: 2px solid rgba(255,255,255,.28)">
        <div style="font-family: 'Instrument Serif', serif; font-style: italic; font-size: 70px; line-height: 1; width: 90px; color: rgba(255,255,255,.75)">0{i+1}</div>
        <div style="display: flex; flex-direction: column; gap: 8px"><div style="font-weight: 800; font-size: 48px; line-height: 1.1; white-space: nowrap">{t}</div><div style="font-weight: 500; font-size: 32px; color: rgba(255,255,255,.78); white-space: nowrap">{s}</div></div>
      </div>''')
    ring = f'''<svg aria-hidden="true" width="1500" height="1500" viewBox="0 0 1500 1500" style="position: absolute; right: -520px; top: 200px; overflow: visible">
      <defs><filter id="cs" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="30"/></filter></defs>
      <circle cx="770" cy="790" r="520" fill="none" stroke="#3A0008" stroke-opacity=".45" stroke-width="160" stroke-linecap="round" stroke-dasharray="{2*math.pi*520*291/360:.1f} {2*math.pi*520:.1f}" transform="rotate(-105 770 790)" filter="url(#cs)"/>
      <circle cx="750" cy="750" r="520" fill="none" stroke="#FFFFFF" stroke-width="160" stroke-linecap="round" stroke-dasharray="{2*math.pi*520*291/360:.1f} {2*math.pi*520:.1f}" transform="rotate(-105 750 750)"/>
      <circle cx="750" cy="750" r="112" fill="#FFFFFF"/>
    </svg>'''
    body = f'''
  {ring}
  <svg aria-hidden="true" width="{W}" height="{H}" viewBox="0 0 {W} {H}" style="position: absolute; left: 0; top: 0">
    <defs><pattern id="ln" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="2" height="18" fill="#fff" fill-opacity=".05"/></pattern></defs>
    <rect width="{W}" height="{H}" fill="url(#ln)"/>
  </svg>

  <div style="position: absolute; left: 130px; top: 120px; right: 130px; bottom: 110px; display: flex; flex-direction: column">
    <div style="display: flex; align-items: center; justify-content: space-between">
      <img src="{{LOCKUP_WHITE}}" alt="Cohort Zero" style="height: 104px">
      <div style="font-weight: 800; font-size: 36px; letter-spacing: .26em; white-space: nowrap">APPLICATIONS OPEN</div>
    </div>
    <div style="margin-top: 140px"><span style="display: inline-block; background: #0A0A0E; padding: 18px 34px; font-weight: 800; font-size: 40px; letter-spacing: .26em">CAMPUS AMBASSADOR PROGRAM</span></div>
    <div style="font-family: 'Instrument Serif', serif; font-size: 310px; line-height: .86; margin-top: 46px; letter-spacing: -.01em; text-shadow: 0 20px 60px rgba(60,0,10,.45)">Lead your<br><span style="font-style: italic">campus.</span></div>
    <div style="margin-top: 70px; font-weight: 600; font-size: 50px; line-height: 1.25; max-width: 1150px">Be the face of Cohort Zero at your university, and build it with us from day one.</div>
    <div style="margin-top: 80px; width: 1400px">
      <div style="font-weight: 800; font-size: 34px; letter-spacing: .3em; margin-bottom: 16px; color: rgba(255,255,255,.85)">WHAT YOU GET</div>
      {''.join(rows)}
      <div style="border-top: 2px solid rgba(255,255,255,.28)"></div>
    </div>
    <div style="flex: 1"></div>
    <div style="display: flex; flex-direction: column; gap: 14px">
      <div style="font-weight: 700; font-size: 32px; letter-spacing: .28em; color: rgba(255,255,255,.8)">YOUR PATH</div>
      <div style="display: flex; align-items: center; gap: 26px; font-weight: 800; font-size: 50px; white-space: nowrap">Ambassador<span style="width: 70px; height: 4px; background: rgba(255,255,255,.6)"></span>Campus Director<span style="width: 70px; height: 4px; background: rgba(255,255,255,.6)"></span>Regional Lead</div>
    </div>
    <div style="margin-top: 60px; display: flex; align-items: center; justify-content: space-between">
      <div style="padding: 34px 90px; border-radius: 999px; background: #FFFFFF; color: {RED2}; font-weight: 900; font-size: 80px; letter-spacing: .03em; box-shadow: 0 30px 60px rgba(60,0,10,.4)">APPLY NOW</div>
      <div style="display: flex; flex-direction: column; align-items: flex-end; gap: 8px"><div style="font-weight: 800; font-size: 50px">Link in bio</div><div style="font-weight: 600; font-size: 30px; letter-spacing: .16em; color: rgba(255,255,255,.8)">@COHORT_ZERO</div></div>
    </div>
  </div>
'''
    return page('Cohort Zero · Campus Ambassador Program · Red Edition', body, bg)


# ---------------- Variant D: Light Edition ----------------
def variant_d():
    bg = ('radial-gradient(1300px 1100px at 90% 4%, rgba(255,46,69,.20) 0%, rgba(255,46,69,0) 70%), '
          'radial-gradient(1100px 900px at 78% 58%, rgba(255,46,69,.10) 0%, rgba(255,46,69,0) 70%), '
          'linear-gradient(180deg, #FFFFFF 0%, #FAF8F6 55%, #F3EEEA 100%)')
    INK = ('background: linear-gradient(180deg, #3A3A44 0%, #0B0B0F 60%, #26262E 100%); '
           '-webkit-background-clip: text; background-clip: text; color: transparent')
    ring_size = 1180
    body = f"""
  <svg aria-hidden="true" width="{W}" height="{H}" viewBox="0 0 {W} {H}" style="position: absolute; left: 0; top: 0">
    <defs><pattern id="dotsL" width="44" height="44" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="2" fill="#0B0B0F" fill-opacity=".07"/></pattern>
    <linearGradient id="fadeL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <mask id="dmL"><rect width="{W}" height="{H}" fill="url(#fadeL)"/></mask></defs>
    <rect x="0" y="980" width="{W}" height="1150" fill="url(#dotsL)" mask="url(#dmL)"/>
    <circle cx="-260" cy="1650" r="1020" fill="none" stroke="#C8102E" stroke-opacity=".05" stroke-width="140"/>
    <circle cx="-260" cy="1650" r="1240" fill="none" stroke="#C8102E" stroke-opacity=".18" stroke-width="3"/>
  </svg>

  <div style="position: absolute; left: 130px; top: 120px; right: 130px; display: flex; align-items: center; justify-content: space-between">
    <img src="{{LOCKUP_DARK}}" alt="Cohort Zero" style="height: 108px">
    <div style="display: flex; align-items: center; gap: 20px; padding: 24px 46px; border-radius: 999px; background: linear-gradient(135deg, #FF3A50, #B00D27); box-shadow: 0 18px 40px rgba(200,16,46,.3); font-weight: 800; font-size: 38px; letter-spacing: .2em; color: #fff"><span style="width: 20px; height: 20px; border-radius: 50%; background: #fff"></span>NOW RECRUITING</div>
  </div>

  <div style="position: absolute; left: 122px; top: 330px; width: 1960px">
    <div style="font-weight: 900; font-size: 330px; line-height: .86; letter-spacing: -.02em; {INK}">CAMPUS</div>
    <div style="font-family: 'Instrument Serif', serif; font-style: italic; font-size: 360px; line-height: .9; margin-top: -40px; margin-left: 90px; {REDTXT}">Ambassador<span style="-webkit-text-fill-color: #0B0B0F">.</span></div>
    <div style="display: flex; align-items: center; gap: 28px; margin-top: 26px; margin-left: 8px; font-weight: 700; font-size: 44px; letter-spacing: .34em; color: #1A1A20; white-space: nowrap">
      <span>PROGRAM</span><span style="width: 14px; height: 14px; border-radius: 50%; background: {RED}"></span><span style="color: #6B6B74">UNIVERSITIES ACROSS PAKISTAN</span>
    </div>
  </div>

  <div style="position: absolute; left: {1668 - ring_size//2}px; top: {1560 - ring_size//2}px; width: {ring_size}px; height: {ring_size}px">
    {ring_svg(ring_size, r=432, sw=116, dot=False, uid='d', glow_op=.28, shadow_op=.18)}
  </div>
  <div style="position: absolute; left: {1668-43}px; top: 1000px; -webkit-mask-image: linear-gradient(180deg, transparent 0%, #000 55%); mask-image: linear-gradient(180deg, transparent 0%, #000 55%)">{lanyard(190)}</div>
  <div style="position: absolute; left: {1668-250}px; top: 1160px; transform: rotate(5deg); transform-origin: 50% 0">{id_card(500, shadow='0 50px 90px rgba(90,10,25,.28)')}</div>

  <div style="position: absolute; left: 130px; top: 1080px; width: 1180px">
    <div style="font-weight: 700; font-size: 64px; line-height: 1.12; margin-bottom: 54px; color: #0B0B0F">Be the <span style="font-family: 'Instrument Serif', serif; font-style: italic; font-weight: 400; font-size: 84px; color: {RED2}">face</span> of Cohort Zero<br>on your campus.</div>
    {perk_rows(title='#0B0B0F', sub='#5A5A64', light=True)}
  </div>

  <div style="position: absolute; left: 130px; top: 2060px">{path_track(1900, accent=RED2, label_color='#0B0B0F', line='rgba(200,16,46,.9)', base='rgba(200,16,46,.2)', halo='rgba(200,16,46,.08)')}</div>

  <div style="position: absolute; left: 130px; top: 2405px; width: 1900px; height: 165px; border-radius: 999px; background: linear-gradient(90deg, #FF3A50 0%, #C8102E 60%, #8C0A20 100%); box-shadow: 0 24px 60px rgba(200,16,46,.32), inset 0 2px 0 rgba(255,255,255,.35); display: flex; align-items: center; justify-content: space-between; padding: 0 70px; box-sizing: border-box; color: #fff">
    <div style="font-weight: 900; font-size: 92px; letter-spacing: .02em">APPLY NOW</div>
    <div style="display: flex; flex-direction: column; align-items: flex-end; gap: 6px"><div style="font-weight: 700; font-size: 44px">Link in bio</div><div style="font-weight: 600; font-size: 32px; color: rgba(255,255,255,.85)">Open to students of every university</div></div>
  </div>

  <div style="position: absolute; left: 130px; right: 130px; top: 2622px; display: flex; justify-content: space-between; font-weight: 700; font-size: 28px; letter-spacing: .2em; color: #6B6B74; white-space: nowrap">
    <span>@COHORT_ZERO · COHORTZERO.CO@GMAIL.COM</span><span>ZERO <span style="color: {RED2}">TO</span> ONE</span>
  </div>
"""
    return page('Cohort Zero · Campus Ambassador Program · Light Edition', body, bg)


files = {'Crimson-Ring.dc.html': variant_a(), 'Gold-Medal.dc.html': variant_b(), 'Red-Edition.dc.html': variant_c(), 'Light-Edition.dc.html': variant_d()}
for k, v in files.items():
    open(os.path.join(OUT, k), 'w').write(v)
print('wrote', list(files))
