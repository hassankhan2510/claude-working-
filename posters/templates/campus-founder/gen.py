import os
D=os.path.dirname(os.path.abspath(__file__))
FONT='<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&display=swap">'
T={
 'dark':dict(bg="radial-gradient(circle at 92% 30%,rgba(200,16,46,.55),rgba(200,16,46,0) 46%),radial-gradient(circle at 0% 100%,rgba(200,16,46,.28),rgba(200,16,46,0) 40%),#0B0B0F",
   logo='lockup-t.png',ink='#F7F2EC',soft='#B9B1A9',muted='#77707A',accent='#FF2E45',strike='#FF2E45',ring='#E8193A',pillbg='#FF2E45',pillink='#FFFFFF',ctabg='#FF2E45',ctaink='#FFFFFF',rule='rgba(247,242,236,.14)',dot='#FF2E45'),
 'red':dict(bg="radial-gradient(circle at 90% 25%,rgba(255,80,100,.55),rgba(255,80,100,0) 45%),radial-gradient(circle at 0% 100%,rgba(70,0,10,.55),rgba(70,0,10,0) 50%),#C8102E",
   logo='lockup-white.png',ink='#FFFFFF',soft='#FFE1E5',muted='#F4A8B2',accent='#0B0B0F',strike='#0B0B0F',ring='#FFFFFF',pillbg='#0B0B0F',pillink='#FFFFFF',ctabg='#0B0B0F',ctaink='#FFFFFF',rule='rgba(255,255,255,.25)',dot='#0B0B0F'),
}
PERKS=[('Lead it on your campus','Start it, build a team, run it'),
       ('Real leadership experience','Founder-level ownership from day one'),
       ('Founders &amp; builders network','Across Pakistan and beyond'),
       ('Mentorship from the core team','Direct access, real guidance'),
       ('Priority access','To sessions, events and opportunities'),
       ('A title worth sharing','Campus Founder, on your LinkedIn')]
def page(t):
    c=T[t]
    perks=''.join(f'<div class="pk"><span class="d"></span><div><p class="pt">{a}</p><p class="ps">{b}</p></div></div>' for a,b in PERKS)
    return f'''<html><head>{FONT}<style>
*{{box-sizing:border-box;margin:0;padding:0}}
body{{width:1080px;height:1350px;position:relative;overflow:hidden;font-family:Poppins,Arial,sans-serif;background:{c['bg']};color:{c['ink']}}}
.abs{{position:absolute}}
.pk{{display:flex;gap:16px;align-items:flex-start}}
.d{{width:12px;height:12px;border-radius:50%;background:{c['dot']};margin-top:11px;flex:none;box-shadow:0 0 0 6px {c['rule']}}}
.pt{{font-size:24px;font-weight:700;line-height:1.25}}
.ps{{font-size:17px;font-weight:400;color:{c['soft']};margin-top:2px}}
</style></head><body>
<svg class="abs" style="left:580px;top:-150px;width:820px;height:820px" viewBox="0 0 820 820"><circle cx="410" cy="410" r="380" fill="none" stroke="{c['ring']}" stroke-opacity=".9" stroke-width="3"/><circle cx="410" cy="410" r="300" fill="none" stroke="{c['ring']}" stroke-opacity=".14" stroke-width="2"/><circle cx="410" cy="410" r="220" fill="none" stroke="{c['ring']}" stroke-opacity=".07" stroke-width="2"/><circle cx="679" cy="141" r="16" fill="{c['ring']}"/></svg>
<img class="abs" src="file://{D}/{c['logo']}" style="left:72px;top:66px;height:54px">
<p class="abs" style="right:72px;top:72px;background:{c['pillbg']};color:{c['pillink']};font-size:18px;font-weight:700;letter-spacing:.18em;padding:10px 22px;border-radius:999px">APPLICATIONS OPEN</p>
<p class="abs" style="left:74px;top:178px;font-size:86px;font-weight:800;line-height:1;letter-spacing:-2px;color:{c['ink']}">BE A</p>
<p class="abs" style="left:66px;top:262px;font-size:168px;font-weight:900;line-height:1;letter-spacing:-5px">CAMPUS</p>
<p class="abs" style="left:62px;top:432px;font-size:182px;font-weight:900;line-height:1;letter-spacing:-6px;color:{c['accent']}">FOUNDER</p>
<p class="abs" style="left:72px;top:672px;width:900px;font-size:28px;font-weight:500;line-height:1.4;color:{c['soft']}">Don’t just promote Cohort Zero. <span style="color:{c['ink']};font-weight:700">Launch it, build a team and lead it on your campus.</span></p>
<div class="abs" style="left:72px;top:786px;width:936px;display:grid;grid-template-columns:1fr 1fr;gap:22px 40px;border-top:1px solid {c['rule']};padding-top:30px">{perks}</div>
<div class="abs" style="left:72px;top:1110px;width:936px">
<div style="position:relative;height:30px"><div style="position:absolute;left:6px;right:6px;top:14px;height:2px;background:{c['rule']}"></div>
<div style="position:absolute;left:0;top:8px;width:14px;height:14px;border-radius:50%;background:{c['dot']}"></div><div style="position:absolute;left:461px;top:8px;width:14px;height:14px;border-radius:50%;background:{c['dot']}"></div><div style="position:absolute;right:0;top:8px;width:14px;height:14px;border-radius:50%;background:{c['dot']}"></div></div>
<div style="display:grid;grid-template-columns:1fr 1fr 1fr;font-size:19px;font-weight:700;letter-spacing:.08em;margin-top:6px"><span>CAMPUS FOUNDER</span><span style="text-align:center">CAMPUS DIRECTOR</span><span style="text-align:right">REGIONAL LEAD</span></div></div>
<div class="abs" style="left:72px;top:1206px;width:936px;display:flex;align-items:center;gap:30px">
<div style="display:flex;align-items:center;gap:16px;background:{c['ctabg']};color:{c['ctaink']};font-size:32px;font-weight:800;letter-spacing:.06em;padding:22px 44px 22px 52px;border-radius:999px;box-shadow:0 14px 40px rgba(0,0,0,.35),0 0 0 8px {c['rule']}">APPLY NOW<svg width="34" height="34" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3.5v10.2l-2.1-2.1a1.6 1.6 0 0 0-2.3 2.3l5 5.1c.6.6 1.4 1 2.3 1H16a4 4 0 0 0 4-4v-4.3a1.8 1.8 0 0 0-3.2-1.1 1.8 1.8 0 0 0-3-.6 1.8 1.8 0 0 0-2.8-.5V3.5a1.5 1.5 0 0 0-3 0z" fill="{c['ctaink']}"/></svg></div>
<p style="font-size:21px;font-weight:500;color:{c['soft']};line-height:1.35">Link in bio<br><span style="color:{c['ink']};font-weight:600">Open to students of every university</span></p></div>
</body></html>'''
for t in T: open(os.path.join(D,f'campus-founder-{t}.html'),'w').write(page(t))
