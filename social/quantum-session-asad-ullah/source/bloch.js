// Bloch-sphere outline: bloch(el,{c:colour,a:accent})
function bloch(el,o){const c=o.c,a=o.a,w=o.w||2;el.innerHTML=`<svg viewBox="-110 -110 220 220" width="100%" height="100%" style="overflow:visible">
<circle r="100" fill="none" stroke="${c}" stroke-width="${w*0.6}"/>
<ellipse rx="100" ry="30" fill="none" stroke="${c}" stroke-width="${w*0.5}"/>
<ellipse rx="30" ry="100" fill="none" stroke="${c}" stroke-width="${w*0.4}" stroke-dasharray="3 4"/>
<line y1="-108" y2="108" stroke="${c}" stroke-width="${w*0.4}" stroke-dasharray="2 4"/>
<line x1="-108" x2="108" stroke="${c}" stroke-width="${w*0.4}" stroke-dasharray="2 4"/>
<line x1="0" y1="0" x2="58" y2="-70" stroke="${a}" stroke-width="${w*1.3}" stroke-linecap="round"/>
<circle cx="58" cy="-70" r="${w*2.6}" fill="${a}"/>
<text x="6" y="-114" fill="${c}" font-size="12" font-family="Poppins" font-weight="600">|0⟩</text>
<text x="6" y="124" fill="${c}" font-size="12" font-family="Poppins" font-weight="600">|1⟩</text></svg>`}
function fill(){const q=new URLSearchParams(location.search);const w=q.get('when');if(w)document.querySelectorAll('[data-when]').forEach(e=>e.innerHTML=w)}
