"""Builds the three Impact Innovators Cup 2026 standee designs as HTML.

Standee: 2.5 ft x 6 ft portrait = 30 in x 72 in. CSS works at 96 px/in, so
the page is 2880 x 6912 px. Keep all key content inside the safe area:
150 px (~1.6 in) from the sides and top, and 430 px (~4.5 in) from the
bottom, which a roll-up stand's base usually covers.

Run: python3 build.py && node render.js
"""

W, H = 2880, 6912

COHORT_MARK = (
    '<svg viewBox="0 0 200 200" class="czmark"><circle cx="100" cy="100" r="70" fill="none" stroke="{c}" '
    'stroke-width="22" stroke-linecap="round" stroke-dasharray="356.5 439.8" transform="rotate(-105 100 100)"/>'
    '<circle cx="100" cy="100" r="15" fill="{c}"/></svg>'
)

FONTS = """
@font-face{font-family:Inter;src:url(Inter-Variable-latin.woff2) format('woff2');font-weight:100 900}
@font-face{font-family:Serif;src:url(InstrumentSerif-Regular-latin.woff2) format('woff2')}
@page{size:30in 72in;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:2880px;height:6912px;overflow:hidden}
.page{position:relative;width:2880px;height:6912px;overflow:hidden}
body{font-family:Inter,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.serif{font-family:Serif;font-weight:400}
"""

# ------------------------------------------------------------------ content

TITLE_KICKER = 'Accessibility &amp; Inclusion Summit 2026'
THEME = 'Technology for Accessibility &amp; Health'
TAGLINE = 'Build tech that changes lives.'
CLOSING = 'Access for All, Inclusion Always.'
TRACKS = [
    ('01', 'Accessibility Tech', 'Tools that remove barriers for persons with special abilities'),
    ('02', 'HealthTech', 'Ideas that improve health, care and wellbeing'),
]
DAYS = [
    ('Day 1', 'Wednesday, 16 December 2026', 'Project Display', 'Shortlisted teams demo their builds'),
    ('Day 2', 'Thursday, 17 December 2026', 'Grand Finale', 'Talks, activities and the Top 3 awards'),
]
JUDGING = ['Impact', 'Innovation', 'Usability', 'Feasibility']
PRIZES = [('1st', '50,000'), ('2nd', '30,000'), ('3rd', '20,000')]


def partners(theme):
    """Footer credits. theme: 'dark' or 'light' for which NexAura file to use."""
    nex = 'assets/nexaura-white.svg' if theme == 'dark' else 'assets/nexaura-dark.svg'
    return f"""
    <div class="partners">
      <div class="pcell"><div class="plabel">Organised by</div><div class="ptext">NUTECH Accessibility<br>&amp; Inclusion Society</div></div>
      <div class="pcell"><div class="plabel">Supported by</div><div class="ptext">Office of Student Affairs<br>(OSA), NUTECH</div></div>
      <div class="pcell"><div class="plabel">Industry Sponsor</div><img class="nexlogo" src="{nex}"></div>
      <div class="pcell"><div class="plabel">Media Partner &amp; Collaborator</div><div class="czlogo">{COHORT_MARK.format(c='#E3122C')}<span>Cohort Zero</span></div></div>
    </div>"""


# ------------------------------------------------------------------ A: Emerald Prestige

A = FONTS + """
:root{--g1:#0E5A4B;--g2:#063A30;--g3:#03241D;--gold:#D9B65E;--gold2:#F1DDA0;--cream:#F7F2E4}
.page{background:radial-gradient(2600px 2400px at 50% 18%, #11705C 0%, var(--g2) 55%, var(--g3) 100%);color:var(--cream)}
.frame{position:absolute;inset:80px 80px 80px 80px;border:5px solid var(--gold);opacity:.85}
.frame2{position:absolute;inset:104px;border:2px solid var(--gold);opacity:.5}
.rings{position:absolute;left:50%;top:1720px;width:3600px;height:3600px;margin-left:-1800px;margin-top:-1800px;border-radius:50%;
  background:repeating-radial-gradient(circle, rgba(217,182,94,.10) 0 3px, transparent 3px 110px);
  -webkit-mask-image:radial-gradient(circle, #000 20%, transparent 62%);mask-image:radial-gradient(circle, #000 20%, transparent 62%)}
.safe{position:absolute;left:190px;right:190px;top:230px;height:6250px;display:flex;flex-direction:column;align-items:center;text-align:center}
.seals{display:flex;gap:90px;align-items:center}
.seal{width:420px;height:420px;border-radius:50%;background:#fff;padding:16px;box-shadow:0 0 0 8px var(--gold),0 30px 80px rgba(0,0,0,.35)}
.seal img{width:100%;height:100%;border-radius:50%;object-fit:cover;display:block}
.kicker{margin-top:90px;font-size:62px;font-weight:700;letter-spacing:.26em;white-space:nowrap;text-transform:uppercase;color:var(--gold)}
.rule{display:flex;align-items:center;gap:40px;justify-content:center}
.rule:before,.rule:after{content:"";width:180px;height:3px;background:var(--gold);opacity:.8}
h1{margin-top:60px;font-family:Serif;font-weight:400;font-size:470px;line-height:.86;letter-spacing:-.02em;color:var(--cream)}
h1 em{font-style:italic;color:var(--gold2)}
.cup{margin-top:40px;font-size:150px;font-weight:800;letter-spacing:.42em;color:var(--gold);padding-left:.42em}
.theme{margin-top:90px;font-size:92px;font-weight:600;color:#fff}
.tag{margin-top:26px;font-family:Serif;font-style:italic;font-size:150px;color:var(--gold2)}
.prize{margin-top:100px;width:100%;border:4px solid var(--gold);border-radius:60px;padding:90px 100px 80px;background:linear-gradient(180deg,rgba(217,182,94,.16),rgba(217,182,94,.05))}
.plab{font-size:58px;font-weight:700;letter-spacing:.3em;text-transform:uppercase;color:var(--gold)}
.pbig{margin-top:30px;font-size:330px;font-weight:900;letter-spacing:-.04em;line-height:.9;color:#fff}
.pbig small{font-size:120px;font-weight:800;letter-spacing:0;vertical-align:top;margin-right:30px;color:var(--gold)}
.psub{margin-top:30px;font-size:84px;color:var(--cream);display:flex;align-items:center;justify-content:center;gap:34px}
.psub img{height:96px}
.podium{display:flex;gap:44px;margin-top:80px}
.pod{flex:1;border-radius:36px;padding:44px 20px;background:rgba(3,36,29,.55);border:2px solid rgba(217,182,94,.55)}
.pod.first{background:var(--gold);color:var(--g3);border:none}
.pod .pl{font-size:64px;font-weight:800;letter-spacing:.12em;text-transform:uppercase}
.pod .pv{margin-top:10px;font-size:120px;font-weight:900;letter-spacing:-.03em}
.pod .pv span{font-size:54px;font-weight:700;margin-right:14px;letter-spacing:0}
.cert{margin-top:60px;font-size:74px;font-weight:600;color:#fff}
.cert b{color:var(--gold)}
.sec{margin-top:96px;width:100%}
.shead{font-size:62px;font-weight:700;letter-spacing:.3em;text-transform:uppercase;color:var(--gold)}
.tracks{display:flex;gap:50px;margin-top:50px}
.track{flex:1;text-align:left;border-radius:40px;padding:70px 64px;background:rgba(255,255,255,.06);border:2px solid rgba(247,242,228,.22)}
.track .n{font-size:84px;font-weight:800;color:var(--gold)}
.track .t{margin-top:18px;font-size:118px;font-weight:800;letter-spacing:-.03em;line-height:1;color:#fff}
.track .d{margin-top:26px;font-size:62px;line-height:1.3;color:rgba(247,242,228,.82)}
.days{display:flex;gap:50px;margin-top:50px}
.day{flex:1;text-align:left;padding:10px 0 0 56px;border-left:8px solid var(--gold)}
.day .dn{font-size:64px;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:var(--gold)}
.day .dd{margin-top:10px;font-size:60px;color:rgba(247,242,228,.85)}
.day .dt{margin-top:22px;font-size:110px;font-weight:800;letter-spacing:-.03em;color:#fff}
.day .dx{margin-top:12px;font-size:60px;color:rgba(247,242,228,.82)}
.judge{display:flex;gap:28px;justify-content:center;margin-top:50px}
.judge span{font-size:70px;font-weight:700;padding:26px 56px;border-radius:999px;border:3px solid var(--gold);color:#fff}
.venue{margin-top:90px;font-size:92px;font-weight:700;color:#fff}
.venue b{color:var(--gold)}
.closing{margin-top:40px;font-family:Serif;font-style:italic;font-size:170px;color:var(--gold2)}
.partners{margin-top:auto;width:100%;display:grid;grid-template-columns:1fr 1fr 1fr 1fr;background:var(--cream);color:var(--g3);border-radius:44px;padding:70px 40px}
.pcell{display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:30px;padding:0 20px;border-left:2px solid rgba(6,58,48,.18)}
.pcell:first-child{border-left:none}
.plabel{font-size:42px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--g1)}
.ptext{font-size:52px;font-weight:700;line-height:1.25}
.nexlogo{height:96px;margin-top:20px}
.czlogo{display:flex;align-items:center;gap:22px;margin-top:10px}
.czlogo .czmark{width:110px;height:110px}
.czlogo span{font-size:72px;font-weight:800;letter-spacing:-.02em;color:#0A0A0E}
.base{position:absolute;left:0;right:0;bottom:0;height:300px;background:linear-gradient(90deg,#E9A92E,#2264C4,#6C3B9E,#B8312F,#0E5A4B);opacity:.9}
"""

A_BODY = """
<div class="rings"></div>
<div class="frame"></div><div class="frame2"></div>
<div class="safe">
  <div class="seals">
    <div class="seal"><img src="assets/nutech-seal.png"></div>
    <div class="seal"><img src="assets/nutech-ais-seal.jpg"></div>
  </div>
  <div class="kicker rule">{kicker}</div>
  <h1>Impact<br><em>Innovators</em></h1>
  <div class="cup">CUP 2026</div>
  <div class="theme">{theme}</div>
  <div class="tag">{tag}</div>

  <div class="prize">
    <div class="plab">Prize pool</div>
    <div class="pbig"><small>PKR</small>100,000</div>
    <div class="psub">in API credits, powered by <img src="assets/nexaura-white.svg"></div>
    <div class="podium">{podium}</div>
    <div class="cert"><b>+</b> Certificates for all presenters</div>
  </div>

  <div class="sec"><div class="shead rule">Tracks</div><div class="tracks">{tracks}</div></div>
  <div class="sec"><div class="shead rule">Schedule</div><div class="days">{days}</div></div>
  <div class="sec"><div class="shead rule">Judging criteria</div><div class="judge">{judge}</div></div>

  <div class="venue"><b>NUTECH</b>, Islamabad &nbsp;·&nbsp; 16–17 December 2026</div>
  <div class="closing">{closing}</div>
  {partners}
</div>
<div class="base"></div>
"""


def fill_a():
    podium = ''.join(
        f'<div class="pod{" first" if i == 0 else ""}"><div class="pl">{p}</div><div class="pv"><span>PKR</span>{v}</div></div>'
        for i, (p, v) in enumerate(PRIZES)
    )
    tracks = ''.join(f'<div class="track"><div class="n">{n}</div><div class="t">{t}</div><div class="d">{d}</div></div>' for n, t, d in TRACKS)
    days = ''.join(f'<div class="day"><div class="dn">{a}</div><div class="dd">{b}</div><div class="dt">{c}</div><div class="dx">{d}</div></div>' for a, b, c, d in DAYS)
    judge = ''.join(f'<span>{j}</span>' for j in JUDGING)
    return A_BODY.format(kicker=TITLE_KICKER, theme=THEME, tag=TAGLINE, podium=podium, tracks=tracks, days=days, judge=judge, closing=CLOSING, partners=partners('light'))


# ------------------------------------------------------------------ B: Ivory Editorial

B = FONTS + """
:root{--ink:#06392F;--g:#0E5A4B;--paper:#F8F5EE;--y:#E9A92E;--b:#2264C4;--p:#6C3B9E;--r:#B8312F;--muted:#4C5E58}
.page{background:var(--paper);color:var(--ink)}
.stripe{position:absolute;left:0;right:0;top:0;height:60px;display:flex}
.stripe i{flex:1}
.side{position:absolute;top:60px;bottom:0;right:0;width:40px;background:linear-gradient(180deg,var(--y),var(--b),var(--p),var(--r),var(--g))}
.dots{position:absolute;right:120px;top:520px;width:1100px;height:1100px;background-image:radial-gradient(rgba(14,90,75,.16) 7px, transparent 8px);background-size:70px 70px;
  -webkit-mask-image:radial-gradient(circle, #000 30%, transparent 70%);mask-image:radial-gradient(circle, #000 30%, transparent 70%)}
.safe{position:absolute;left:180px;right:200px;top:250px;height:6230px;display:flex;flex-direction:column}
.top{display:flex;align-items:center;gap:50px}
.top img{width:330px;height:330px;border-radius:50%;object-fit:cover}
.top .org{margin-left:20px;font-size:54px;line-height:1.3;font-weight:600;color:var(--muted)}
.top .org b{display:block;color:var(--ink);font-size:62px;font-weight:800}
.kicker{margin-top:150px;display:inline-flex;align-self:flex-start;font-size:64px;font-weight:800;letter-spacing:.24em;text-transform:uppercase;color:#fff;background:var(--g);padding:28px 50px;border-radius:14px}
h1{margin-top:70px;font-size:392px;font-weight:900;letter-spacing:-.06em;line-height:.84;text-transform:uppercase;color:var(--ink)}
h1 .yr{color:transparent;-webkit-text-stroke:9px var(--ink)}
.cupline{display:flex;align-items:baseline;gap:60px}
.theme{margin-top:90px;font-size:100px;font-weight:700;letter-spacing:-.02em}
.theme span{color:var(--b)}.theme em{font-style:normal;color:var(--r)}
.tag{margin-top:20px;font-family:Serif;font-style:italic;font-size:160px;color:var(--g)}
.prize{margin-top:110px;background:var(--ink);color:#fff;border-radius:56px;padding:90px 100px;position:relative;overflow:hidden}
.prize:after{content:"";position:absolute;right:-300px;top:-300px;width:1000px;height:1000px;border-radius:50%;background:radial-gradient(circle, rgba(233,169,46,.35), transparent 65%)}
.prow{display:flex;justify-content:space-between;align-items:flex-end;position:relative;z-index:1}
.plab{font-size:58px;font-weight:800;letter-spacing:.26em;text-transform:uppercase;color:var(--y)}
.pbig{margin-top:20px;font-size:300px;font-weight:900;letter-spacing:-.05em;line-height:.9}
.pbig small{font-size:110px;letter-spacing:0;margin-right:24px;color:var(--y);vertical-align:top}
.psub{margin-top:24px;font-size:76px;color:rgba(255,255,255,.85);display:flex;align-items:center;gap:30px}
.psub img{height:88px}
.podium{display:flex;gap:40px;margin-top:80px;position:relative;z-index:1}
.pod{flex:1;border-radius:32px;padding:46px 50px;background:rgba(255,255,255,.08);border:2px solid rgba(255,255,255,.18)}
.pod.first{background:var(--y);color:var(--ink);border:none}
.pod .pl{font-size:60px;font-weight:800;letter-spacing:.1em;text-transform:uppercase}
.pod .pv{margin-top:6px;font-size:116px;font-weight:900;letter-spacing:-.03em}
.pod .pv span{font-size:50px;margin-right:12px;letter-spacing:0}
.cert{margin-top:56px;font-size:72px;font-weight:700;position:relative;z-index:1}
.cert b{color:var(--y)}
.shead{margin-top:120px;display:flex;align-items:center;gap:36px;font-size:62px;font-weight:800;letter-spacing:.26em;text-transform:uppercase;color:var(--g)}
.shead:after{content:"";flex:1;height:4px;background:rgba(6,57,47,.18)}
.tracks{display:flex;gap:50px;margin-top:50px}
.track{flex:1;background:#fff;border-radius:40px;padding:70px 64px;box-shadow:0 20px 60px rgba(6,57,47,.08);border-top:18px solid var(--b)}
.track:nth-child(2){border-top-color:var(--r)}
.track .n{font-size:80px;font-weight:900;color:var(--b)}
.track:nth-child(2) .n{color:var(--r)}
.track .t{margin-top:14px;font-size:116px;font-weight:900;letter-spacing:-.04em;line-height:1}
.track .d{margin-top:24px;font-size:62px;line-height:1.3;color:var(--muted)}
.days{display:flex;gap:50px;margin-top:50px}
.day{flex:1;display:flex;gap:44px;align-items:flex-start}
.day .badge{flex:none;width:260px;height:260px;border-radius:40px;background:var(--g);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center}
.day:nth-child(2) .badge{background:var(--p)}
.day .badge b{font-size:150px;font-weight:900;line-height:.9;letter-spacing:-.04em}
.day .badge i{font-style:normal;font-size:48px;font-weight:700;letter-spacing:.14em}
.day .dn{font-size:56px;font-weight:800;letter-spacing:.18em;text-transform:uppercase;color:var(--muted)}
.day .dt{margin-top:10px;font-size:104px;font-weight:900;letter-spacing:-.04em;line-height:1}
.day .dx{margin-top:16px;font-size:58px;line-height:1.3;color:var(--muted)}
.judge{display:flex;gap:28px;margin-top:50px}
.judge span{flex:1;text-align:center;font-size:70px;font-weight:800;padding:34px 10px;border-radius:24px;color:#fff}
.judge span:nth-child(1){background:var(--b)}.judge span:nth-child(2){background:var(--p)}.judge span:nth-child(3){background:var(--r)}.judge span:nth-child(4){background:var(--y);color:var(--ink)}
.venue{margin-top:120px;display:flex;justify-content:space-between;align-items:center;font-size:88px;font-weight:800}
.venue span{color:var(--muted);font-weight:600}
.closing{margin-top:40px;font-family:Serif;font-style:italic;font-size:176px;color:var(--g)}
.partners{margin-top:auto;display:grid;grid-template-columns:1fr 1fr 1fr 1fr;border-top:4px solid var(--ink);padding-top:70px}
.pcell{display:flex;flex-direction:column;gap:30px;padding-right:30px}
.plabel{font-size:42px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:var(--g)}
.ptext{font-size:54px;font-weight:700;line-height:1.25}
.nexlogo{height:96px;align-self:flex-start;margin-top:14px}
.czlogo{display:flex;align-items:center;gap:22px;margin-top:6px}
.czlogo .czmark{width:110px;height:110px}
.czlogo span{font-size:72px;font-weight:800;letter-spacing:-.02em;color:#0A0A0E}
"""

B_BODY = """
<div class="stripe"><i style="background:#E9A92E"></i><i style="background:#2264C4"></i><i style="background:#6C3B9E"></i><i style="background:#B8312F"></i><i style="background:#0E5A4B"></i></div>
<div class="side"></div>
<div class="dots"></div>
<div class="safe">
  <div class="top">
    <img src="assets/nutech-seal.png"><img src="assets/nutech-ais-seal.jpg">
    <div class="org"><b>National University of Technology</b>NUTECH Accessibility &amp; Inclusion Society</div>
  </div>
  <div class="kicker">{kicker}</div>
  <h1>Impact<br>Innovators<br><span class="cupline">Cup <span class="yr">2026</span></span></h1>
  <div class="theme">Technology for <span>Accessibility</span> &amp; <em>Health</em></div>
  <div class="tag">{tag}</div>

  <div class="prize">
    <div class="plab">Prize pool</div>
    <div class="pbig"><small>PKR</small>100,000</div>
    <div class="psub">in API credits, powered by <img src="assets/nexaura-white.svg"></div>
    <div class="podium">{podium}</div>
    <div class="cert"><b>+</b> Certificates for all presenters</div>
  </div>

  <div class="shead">Tracks</div><div class="tracks">{tracks}</div>
  <div class="shead">Schedule</div><div class="days">{days}</div>
  <div class="shead">Judging criteria</div><div class="judge">{judge}</div>

  <div class="venue"><div>NUTECH, Islamabad</div><span>16–17 December 2026</span></div>
  <div class="closing">{closing}</div>
  {partners}
</div>
"""


def fill_b():
    podium = ''.join(
        f'<div class="pod{" first" if i == 0 else ""}"><div class="pl">{p}</div><div class="pv"><span>PKR</span>{v}</div></div>'
        for i, (p, v) in enumerate(PRIZES)
    )
    tracks = ''.join(f'<div class="track"><div class="n">{n}</div><div class="t">{t}</div><div class="d">{d}</div></div>' for n, t, d in TRACKS)
    days = ''.join(
        f'<div class="day"><div class="badge"><b>{b.split()[1]}</b><i>DEC</i></div><div><div class="dn">{a} · {b.split(",")[0]}</div><div class="dt">{c}</div><div class="dx">{d}</div></div></div>'
        for a, b, c, d in DAYS
    )
    judge = ''.join(f'<span>{j}</span>' for j in JUDGING)
    return B_BODY.format(kicker=TITLE_KICKER, tag=TAGLINE, podium=podium, tracks=tracks, days=days, judge=judge, closing=CLOSING, partners=partners('light'))


# ------------------------------------------------------------------ C: Midnight Spectrum

C = FONTS + """
:root{--bg:#050913;--y:#F2B13A;--b:#3A7BFF;--p:#8B5CF6;--r:#E5484D;--g:#12B886;--soft:rgba(255,255,255,.72)}
.page{background:var(--bg);color:#fff}
.glow{position:absolute;border-radius:50%;filter:blur(160px);opacity:.55}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.05) 2px,transparent 2px),linear-gradient(90deg,rgba(255,255,255,.05) 2px,transparent 2px);background-size:160px 160px;
  -webkit-mask-image:linear-gradient(180deg,#000 0%,transparent 30%,transparent 70%,#000 100%);mask-image:linear-gradient(180deg,#000 0%,transparent 30%,transparent 70%,#000 100%)}
.safe{position:absolute;left:180px;right:180px;top:240px;height:6240px;display:flex;flex-direction:column}
.top{display:flex;justify-content:space-between;align-items:center}
.seals{display:flex;gap:40px}
.seals div{width:300px;height:300px;border-radius:50%;background:#fff;padding:10px}
.seals img{width:100%;height:100%;border-radius:50%;object-fit:cover;display:block}
.toptext{text-align:right;font-size:50px;line-height:1.35;color:var(--soft);font-weight:600}
.toptext b{display:block;color:#fff;font-size:58px;font-weight:800}
.kicker{margin-top:140px;font-size:64px;font-weight:700;letter-spacing:.3em;text-transform:uppercase;color:var(--y)}
h1{margin-top:60px;font-size:450px;font-weight:900;letter-spacing:-.06em;line-height:.85}
h1 .cup{display:block;font-family:Serif;font-weight:400;font-style:italic;letter-spacing:-.02em;font-size:420px;color:var(--y)}
.spec{margin-top:70px;height:18px;border-radius:9px;width:1400px;background:linear-gradient(90deg,var(--y),var(--r),var(--p),var(--b),var(--g))}
.theme{margin-top:70px;font-size:104px;font-weight:800;letter-spacing:-.02em}
.tag{margin-top:24px;font-size:96px;color:var(--soft);font-weight:500}
.prize{margin-top:100px;border-radius:60px;padding:90px 100px;background:linear-gradient(135deg,rgba(58,123,255,.20),rgba(139,92,246,.18) 50%,rgba(242,177,58,.14));border:3px solid rgba(255,255,255,.18)}
.plab{font-size:58px;font-weight:800;letter-spacing:.28em;text-transform:uppercase;color:var(--y)}
.pbig{margin-top:24px;font-size:320px;font-weight:900;letter-spacing:-.05em;line-height:.9}
.pbig small{font-size:110px;margin-right:26px;letter-spacing:0;color:var(--y);vertical-align:top}
.psub{margin-top:24px;font-size:78px;color:var(--soft);display:flex;align-items:center;gap:30px}
.psub img{height:90px}
.podium{display:flex;gap:40px;margin-top:80px}
.pod{flex:1;border-radius:32px;padding:46px 50px;background:rgba(5,9,19,.55);border:2px solid rgba(255,255,255,.16)}
.pod.first{background:var(--y);color:#141006;border:none}
.pod .pl{font-size:60px;font-weight:800;letter-spacing:.1em;text-transform:uppercase}
.pod .pv{margin-top:6px;font-size:116px;font-weight:900;letter-spacing:-.03em}
.pod .pv span{font-size:50px;margin-right:12px;letter-spacing:0}
.cert{margin-top:56px;font-size:72px;font-weight:700}
.cert b{color:var(--y)}
.shead{margin-top:100px;font-size:62px;font-weight:800;letter-spacing:.28em;text-transform:uppercase;color:var(--soft)}
.tracks{display:flex;gap:50px;margin-top:46px}
.track{flex:1;border-radius:40px;padding:70px 64px;background:rgba(255,255,255,.05);border:2px solid rgba(255,255,255,.14);position:relative;overflow:hidden}
.track:before{content:"";position:absolute;left:0;top:0;right:0;height:14px;background:linear-gradient(90deg,var(--b),var(--p))}
.track:nth-child(2):before{background:linear-gradient(90deg,var(--r),var(--y))}
.track .n{font-size:80px;font-weight:900;color:var(--b)}
.track:nth-child(2) .n{color:var(--r)}
.track .t{margin-top:14px;font-size:116px;font-weight:900;letter-spacing:-.04em;line-height:1}
.track .d{margin-top:24px;font-size:62px;line-height:1.3;color:var(--soft)}
.days{display:flex;gap:50px;margin-top:46px}
.day{flex:1;border-radius:40px;padding:60px 64px;background:rgba(255,255,255,.05);border:2px solid rgba(255,255,255,.14)}
.day .dn{font-size:58px;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:var(--y)}
.day .dd{margin-top:8px;font-size:58px;color:var(--soft)}
.day .dt{margin-top:24px;font-size:108px;font-weight:900;letter-spacing:-.04em;line-height:1}
.day .dx{margin-top:16px;font-size:58px;line-height:1.3;color:var(--soft)}
.judge{display:flex;gap:28px;margin-top:46px}
.judge span{flex:1;text-align:center;font-size:70px;font-weight:800;padding:34px 10px;border-radius:999px;border:3px solid rgba(255,255,255,.3)}
.judge span:nth-child(1){border-color:var(--b)}.judge span:nth-child(2){border-color:var(--p)}.judge span:nth-child(3){border-color:var(--r)}.judge span:nth-child(4){border-color:var(--y)}
.venue{margin-top:120px;font-size:92px;font-weight:800}
.venue span{color:var(--y)}
.closing{margin-top:30px;font-family:Serif;font-style:italic;font-size:176px}
.partners{margin-top:auto;display:grid;grid-template-columns:1fr 1fr 1fr 1fr;background:#fff;color:#0B1020;border-radius:44px;padding:70px 50px}
.pcell{display:flex;flex-direction:column;gap:30px;padding:0 26px;border-left:2px solid rgba(11,16,32,.12)}
.pcell:first-child{border-left:none;padding-left:0}
.plabel{font-size:42px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:#5B6478}
.ptext{font-size:54px;font-weight:700;line-height:1.25}
.nexlogo{height:96px;align-self:flex-start;margin-top:14px}
.czlogo{display:flex;align-items:center;gap:22px;margin-top:6px}
.czlogo .czmark{width:110px;height:110px}
.czlogo span{font-size:72px;font-weight:800;letter-spacing:-.02em;color:#0A0A0E}
.base{position:absolute;left:0;right:0;bottom:0;height:24px;background:linear-gradient(90deg,var(--y),var(--r),var(--p),var(--b),var(--g))}
"""

C_BODY = """
<div class="glow" style="left:-600px;top:-500px;width:2200px;height:2200px;background:#3A7BFF"></div>
<div class="glow" style="right:-700px;top:700px;width:2000px;height:2000px;background:#8B5CF6"></div>
<div class="glow" style="left:-500px;top:3300px;width:1800px;height:1800px;background:#E5484D;opacity:.35"></div>
<div class="glow" style="right:-600px;top:4600px;width:1900px;height:1900px;background:#F2B13A;opacity:.28"></div>
<div class="grid"></div>
<div class="safe">
  <div class="top">
    <div class="seals"><div><img src="assets/nutech-seal.png"></div><div><img src="assets/nutech-ais-seal.jpg"></div></div>
    <div class="toptext"><b>NUTECH Accessibility</b><b>&amp; Inclusion Society</b>presents</div>
  </div>
  <div class="kicker">{kicker}</div>
  <h1>Impact<br>Innovators<span class="cup">Cup 2026</span></h1>
  <div class="spec"></div>
  <div class="theme">{theme}</div>
  <div class="tag">{tag}</div>

  <div class="prize">
    <div class="plab">Prize pool</div>
    <div class="pbig"><small>PKR</small>100,000</div>
    <div class="psub">in API credits, powered by <img src="assets/nexaura-white.svg"></div>
    <div class="podium">{podium}</div>
    <div class="cert"><b>+</b> Certificates for all presenters</div>
  </div>

  <div class="shead">Tracks</div><div class="tracks">{tracks}</div>
  <div class="shead">Schedule</div><div class="days">{days}</div>
  <div class="shead">Judging criteria</div><div class="judge">{judge}</div>

  <div class="venue">NUTECH, Islamabad &nbsp;<span>·</span>&nbsp; 16–17 December 2026</div>
  <div class="closing">{closing}</div>
  {partners}
</div>
<div class="base"></div>
"""


def fill_c():
    podium = ''.join(
        f'<div class="pod{" first" if i == 0 else ""}"><div class="pl">{p}</div><div class="pv"><span>PKR</span>{v}</div></div>'
        for i, (p, v) in enumerate(PRIZES)
    )
    tracks = ''.join(f'<div class="track"><div class="n">{n}</div><div class="t">{t}</div><div class="d">{d}</div></div>' for n, t, d in TRACKS)
    days = ''.join(f'<div class="day"><div class="dn">{a}</div><div class="dd">{b}</div><div class="dt">{c}</div><div class="dx">{d}</div></div>' for a, b, c, d in DAYS)
    judge = ''.join(f'<span>{j}</span>' for j in JUDGING)
    return C_BODY.format(kicker=TITLE_KICKER, theme=THEME, tag=TAGLINE, podium=podium, tracks=tracks, days=days, judge=judge, closing=CLOSING, partners=partners('light'))


def page(css, body):
    return f'<!DOCTYPE html><html><head><meta charset="utf-8"><style>{css}</style></head><body><div class="page">{body}</div></body></html>'


if __name__ == '__main__':
    for name, css, fill in [('a-emerald', A, fill_a), ('b-ivory', B, fill_b), ('c-midnight', C, fill_c)]:
        open(f'standee-{name}.html', 'w').write(page(css, fill()))
        print('wrote', name)
