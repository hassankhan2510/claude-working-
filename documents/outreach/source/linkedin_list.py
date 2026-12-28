import csv,sys
sys.path.insert(0,'.')
from data import EMERGING
src=open('build.py').read().split('rows=[]')[0]
exec(src.split('from data import EMERGING, ESTABLISHED',1)[1])
yc=list(csv.DictReader(open('../../../research/founders/yc-founders.csv')))
RENAMED={'Archal':'Sensor.dev (formerly Archal)','Dialogus':'Duet Machines (formerly Dialogus)','Castari':'MadeThis (formerly Castari)'}
MANUAL={'Talking Computers':[('Parsa Bahraminejad','Founder',''),('Zayaan Mulla','Founder','')],
 'General Inference':[('James Dumay','Co-CEO',''),('Daniel Winter-Wijntjes','Co-CEO','')],
 'Dyad':[('Will Chen','Founder','')]}
SKIP={'Anything':'Shutting down its AI app builder (editor offline 11 Dec 2026). Removed from the list.'}
def pick(fs):
  for key in ('CEO',):
    for f in fs:
      if key in f['title'].upper(): return f
  return fs[0]
rows=[];missing=[]
for i,(c,who,g,h,t,a) in enumerate(EMERGING):
  if c in SKIP: missing.append((c,SKIP[c]));continue
  fs=[f for f in yc if f['company']==c and f['name']]
  if not fs and c in MANUAL: fs=[{'name':n,'title':ti,'linkedin':l} for n,ti,l in MANUAL[c]]
  if not fs: missing.append((c,'Founder not publicly listed. Find via the company website or LinkedIn company page.'));continue
  p=pick(fs);first=p['name'].split()[0].title()
  others='; '.join(f"{f['name'].title() if f['name'].isupper() else f['name']} ({f['title']})"+(f" {f['linkedin']}" if f['linkedin'] else '') for f in fs if f is not p)
  disp=RENAMED.get(c,c)
  body=msg(i,c,'X '+first,g,h,t,a,True).replace(f"Hi X,",f"Hi {first},")
  if c in RENAMED: body=body.replace(c,disp.split(' (')[0])
  note=f"Hi {first}, congrats on {c.split(' (')[0] if c not in RENAMED else disp.split(' (')[0]}! I'm Hassan, Founder of Cohort Zero, a 1,000+ builder ecosystem across Pakistan. We're planning AI hackathons in 2027 and would love your team to power a challenge track. Would be great to connect!"
  rows.append(dict(company=disp,stage=g,founder=(p['name'].title() if p['name'].isupper() else p['name']),title=p['title'],linkedin=p['linkedin'] or 'Search on LinkedIn: '+p['name']+' '+c,other_founders=others,connection_note=note,note_chars=len(note),message=body))
with open('../founders-linkedin-30.csv','w',newline='',encoding='utf-8') as f:
  w=csv.DictWriter(f,fieldnames=list(rows[0]));w.writeheader();w.writerows(rows)
md=['# Founders on LinkedIn: emerging AI startups\n','Send the **connection note** with your request (it fits LinkedIn\'s 300-character limit). Once they accept, send the **full message**.\n','Renamed companies are marked: check their current product before sending.\n']
for n,r in enumerate(rows,1):
  md.append(f"\n---\n\n### {n}. {r['company']}  ·  {r['stage']}\n**Send to:** {r['founder']}, {r['title']}  \n**LinkedIn:** {r['linkedin']}  \n"+(f"**Other founders:** {r['other_founders']}  \n" if r['other_founders'] else '')+f"\n**Connection note** ({r['note_chars']} characters):\n```\n{r['connection_note']}\n```\n**Full message after they accept:**\n```\n{r['message']}\n```\n")
md.append('\n---\n\n## Not included\n'+''.join(f"- **{c}:** {why}\n" for c,why in missing))
open('../founders-linkedin-30.md','w').write('\n'.join(md))
print(len(rows),'rows; missing',missing);print(max(r['note_chars'] for r in rows))
for r in rows[:2]+[x for x in rows if 'Sensor' in x['company']]: print(r['company'],r['founder'],r['linkedin'])
