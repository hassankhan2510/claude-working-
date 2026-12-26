import html
from data import EMERGING, ESTABLISHED
OPEN_E=["Congrats on the launch of {c}!","Loved seeing {c} come out of {g}.","Congrats on {c}, really exciting product.","Just came across {c} and had to reach out."]
OPEN_B=["Big fan of what you and the team are building.","I've been following your work for a while and had to reach out.","Huge respect for what you and the team have built."]
def msg(i,c,who,g,hook,track,angle,early):
    first="[Founder's first name]" if who=="Founder" else who.split()[0]
    k=i%(4 if early else 3)
    if early and k==1 and 'YC' not in g: k=2
    op=(OPEN_E if early else OPEN_B)[k].format(c=c,g=g.split(',')[0])
    hook=hook[0].upper()+hook[1:]
    return f"""Hi {first},

{op} {hook}.

I'm Hassan Khan, Founder of Cohort Zero, one of Pakistan's fastest-growing builder ecosystems: 1,000+ students and young builders across 19+ cities, with strong on-campus support at universities across Pakistan.

We're running AI hackathons in 2027 and would love {c} to power {track}. {angle}

Could you support with API credits for participants and larger credits for the winning teams? A judge or a short workshop from your team would be a great bonus.

Happy to share a one-page overview. Open to a quick chat?

Hassan Khan
Founder, Cohort Zero"""
rows=[]
for i,(c,who,g,h,t,a) in enumerate(EMERGING): rows.append(("A",i+1,c,who,g,msg(i,c,who,g,h,t,a,True)))
for i,(c,who,g,h,t,a) in enumerate(ESTABLISHED): rows.append(("B",i+1,c,who,g,msg(i,c,who,g,h,t,a,False)))
# markdown
md=["# Personalised outreach messages: 60 AI startups\n","Send each message as a LinkedIn DM after connecting, or by email with the subject line shown.\n",
"Part A: 30 emerging startups (start here). Part B: 30 established companies (approach later).\n"]
for part,n,c,who,g,m in rows:
    if n==1: md.append("\n---\n\n## Part A: Emerging startups\n" if part=="A" else "\n---\n\n## Part B: Established companies\n")
    to="the founder / CEO (find on their YC page or LinkedIn)" if who=="Founder" else f"{who}, CEO"
    md.append(f"\n### {part}{n}. {c}\n**Send to:** {to} · **Stage:** {g}  \n**Email subject:** {c} x Cohort Zero: AI hackathons with 1,000+ builders in Pakistan\n\n```\n{m}\n```\n")
open('../outreach-messages-60-startups.md','w').write('\n'.join(md))
# html for pdf
cards=[]
for part,n,c,who,g,m in rows:
    if n==1: cards.append(f'<div class="sec">{"PART A · EMERGING STARTUPS · START HERE" if part=="A" else "PART B · ESTABLISHED COMPANIES · APPROACH LATER"}</div>')
    to="Founder / CEO (YC page or LinkedIn)" if who=="Founder" else f"{who}, CEO"
    cards.append(f'<div class="card"><div class="hd"><span class="n">{part}{n:02d}</span><b>{html.escape(c)}</b><span class="g">{html.escape(g)}</span></div><div class="to">Send to: {html.escape(to)} &nbsp;·&nbsp; Subject: {html.escape(c)} x Cohort Zero: AI hackathons with 1,000+ builders in Pakistan</div><pre>{html.escape(m)}</pre></div>')
doc=f"""<!DOCTYPE html><html><head><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,300..900&family=Instrument+Serif:ital@0;1&display=swap"><style>
@page{{size:A4;margin:14mm 14mm 16mm}}
*{{box-sizing:border-box;margin:0;padding:0}}
body{{font-family:Archivo,sans-serif;color:#141218;font-size:10.5px}}
.cover{{background:#0A0A0C;color:#F4EFE8;padding:16mm 12mm;border-radius:3mm;margin-bottom:6mm}}
.cover small{{font-stretch:125%;font-weight:700;letter-spacing:.3em;font-size:9px;color:#FF2E45}}
.cover h1{{font-family:'Instrument Serif',serif;font-style:italic;font-weight:400;font-size:44px;line-height:1;margin:3mm 0}}
.cover p{{font-size:11px;line-height:1.5;color:rgba(244,239,232,.8);max-width:150mm}}
.sec{{font-stretch:125%;font-weight:800;letter-spacing:.24em;font-size:10px;color:#C8102E;border-bottom:1.5px solid #C8102E;padding:4mm 0 2mm;margin:2mm 0 4mm;break-after:avoid}}
.card{{border:1px solid #E6E0E2;border-radius:2.5mm;padding:4mm 5mm;margin-bottom:4mm;break-inside:avoid}}
.hd{{display:flex;align-items:baseline;gap:3mm}}
.hd .n{{font-stretch:125%;font-weight:800;font-size:9px;color:#C8102E;letter-spacing:.1em}}
.hd b{{font-size:15px;font-weight:800}}
.hd .g{{margin-left:auto;font-size:9px;font-weight:600;color:#7A7580}}
.to{{font-size:8.6px;color:#7A7580;margin:1.2mm 0 2.5mm}}
pre{{font-family:Archivo,sans-serif;white-space:pre-wrap;font-size:10.2px;line-height:1.48;color:#1E1B22}}
</style></head><body>
<div class="cover"><small>COHORT ZERO · SPONSOR OUTREACH</small><h1>60 personalised messages</h1><p>One message per AI startup, written around its product, with a matching hackathon challenge track. Copy, paste and send as a LinkedIn message after connecting, or by email with the subject shown. Start with Part A (emerging startups), then Part B. Replace [Founder's first name] with the founder's name from the company's YC page or LinkedIn, and check each person's current role before sending.</p></div>
{''.join(cards)}</body></html>"""
open('messages.html','w').write(doc)
print(len(rows))
