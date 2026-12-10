import re, json, os
ns={}
exec(open('neon_base.py').read(), ns)
A=ns['html']; trophy=ns['trophy']
root='/tmp/claude-0/s/027790495883/scratchpad/dcanvas2/project'
os.makedirs(root, exist_ok=True)
def save(name, html, title):
    html=re.sub(r'<title>.*?</title>', f'<title>{title}</title>', html, count=1)
    open(f'{root}/{name}','w').write(html); print(name, len(html))

save('Main.dc.html', A, 'Impact Innovators Cup 2026 · Emerald Neon')

# ---------- B: Spotlight Ring ----------
B=A
i=B.index('  <!-- campus photo'); j=B.index('  <!-- neon light trails -->')
ring='''  <!-- light rays + campus inside a neon ring -->
  <div aria-hidden="true" style="position: absolute; left: 0; top: 150px; width: 2880px; height: 2200px; background: repeating-conic-gradient(from 0deg at 50% 50%, rgba(77,255,126,.16) 0deg 3deg, rgba(77,255,126,0) 3deg 10deg); -webkit-mask-image: radial-gradient(closest-side, #000 35%, transparent 100%); mask-image: radial-gradient(closest-side, #000 35%, transparent 100%)"></div>
  <div style="position: absolute; left: 690px; top: 500px; width: 1500px; height: 1500px; border-radius: 50%; overflow: hidden">
    <img src="/_blob/8ec6d27751a5f513aa640a11ac92a06f" alt="NUTECH campus, Islamabad" style="width: 100%; height: 100%; object-fit: cover; object-position: 55% 62%; filter: brightness(.82) saturate(1.2)">
    <div aria-hidden="true" style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(2,27,14,.35) 0%, rgba(2,27,14,0) 30%, rgba(2,27,14,0) 50%, rgba(2,27,14,.9) 100%)"></div>
  </div>
  <div aria-hidden="true" style="position: absolute; left: 660px; top: 470px; width: 1560px; height: 1560px; border-radius: 50%; border: 18px solid #4DFF7E; box-sizing: border-box; box-shadow: 0 0 40px rgba(77,255,126,.95), 0 0 140px rgba(77,255,126,.5), inset 0 0 40px rgba(77,255,126,.7)"></div>
  <div aria-hidden="true" style="position: absolute; left: 600px; top: 410px; width: 1680px; height: 1680px; border-radius: 50%; border: 4px solid rgba(223,255,232,.45); box-sizing: border-box"></div>

'''
B=B[:i]+ring+B[j:]
tB=trophy.replace(ns['orbit'](1),'').replace(ns['orbit'](0),'')
tB=tB.replace('width="1300" height="1560" viewBox="0 0 1000 1200" style="position: absolute; left: 790px; top: 500px','width="1040" height="1248" viewBox="0 0 1000 1200" style="position: absolute; left: 920px; top: 810px')
assert tB!=trophy
B=B.replace(trophy,tB)
# gold 2026 for this one
B=B.replace('<span style="display: inline-block; '+ns['GREEN_TXT']+'">2026</span>','<span style="display: inline-block; '+ns['GOLD_TXT']+'">2026</span>')
save('Spotlight-Ring.dc.html', B, 'Impact Innovators Cup 2026 · Spotlight Ring')

# ---------- C: Electric Night (cyan + lime) ----------
C=A
sub=[('#18E35A','#12C8F0'),('#3BFF74','#3BE3FF'),('#DFFFE8','#E2FBFF'),('#22F062','#1FC8F5'),('#4DFF7E','#3BE3FF'),
('rgba(77,255,126','rgba(59,227,255'),('#5DFF86','#5FE9FF'),('rgba(80,255,130','rgba(70,230,255'),('rgba(100,255,150','rgba(90,225,255'),
('rgba(22,96,52','rgba(14,70,96'),('rgba(3,28,15','rgba(3,18,32'),('rgba(60,255,120','rgba(50,220,255'),('#8DFFA8','#8CEEFF'),
('#CDEBD6','#CFE6F0'),('#BFE8CC','#BCDDEB'),('#9CCBAA','#9BC3D6'),('rgba(110,255,150','rgba(100,230,255'),
('#0E5C2F','#0B3E5C'),('rgba(14,92,47','rgba(11,62,92'),('#0A4A26','#08344F'),('rgba(10,74,38','rgba(8,52,79'),
('#021B0E','#020F1C'),('#03140B','#030A14'),('#021A0D','#020E1A'),('rgba(2,27,14','rgba(2,15,28'),('rgba(2,30,14','rgba(2,16,30'),
('#1BEA5C','#1BC9F0'),('#45FF7C','#45E6FF'),('#E6FFEE','#E6FCFF'),('#2BFF6A','#2BD8FF'),
('mask-image: linear-gradient(180deg, transparent 0%, #000 36%','mask-image: linear-gradient(180deg, transparent 0%, #000 22%')]
for a,b in sub:
    C=C.replace(a,b)
save('Electric-Night.dc.html', C, 'Impact Innovators Cup 2026 · Electric Night')

canvas={"v":3,"createdOnFiles":{"v":1,"at":"2026-12-10T02:10:00Z"},"title":"Impact Innovators Cup 2026 standee (neon)","launch":{"view":"canvas"},"pages":[],
 "boards":{"Main.dc.html":{"x":0,"y":0,"w":2880,"h":6912,"title":"A · Emerald Neon"}},"order":["Main.dc.html"],"notes":{},"designSystems":[]}
json.dump(canvas,open(f'{root}/canvas.json','w'))
