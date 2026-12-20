// draws the award medal into every .medal element (data-size)
document.querySelectorAll('.medal').forEach(el=>{
  const s=+el.dataset.size||300,r=s/2;
  el.innerHTML=`<svg width="${s}" height="${s*1.28}" viewBox="0 0 ${s} ${s*1.28}" aria-hidden="true">
  <defs><radialGradient id="mg" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="#FF6B7B"/><stop offset=".55" stop-color="#D3112D"/><stop offset="1" stop-color="#7A0819"/></radialGradient>
  <linearGradient id="rb" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#E9E3E5"/></linearGradient></defs>
  <path d="M ${r*0.52} ${r*1.55} L ${r*0.28} ${s*1.26} L ${r*0.62} ${s*1.14} L ${r*0.86} ${s*1.27} L ${r*0.98} ${r*1.7} Z" fill="url(#rb)"/>
  <path d="M ${r*1.48} ${r*1.55} L ${r*1.72} ${s*1.26} L ${r*1.38} ${s*1.14} L ${r*1.14} ${s*1.27} L ${r*1.02} ${r*1.7} Z" fill="#0B0B0F"/>
  <circle cx="${r}" cy="${r}" r="${r-4}" fill="url(#mg)"/>
  <circle cx="${r}" cy="${r}" r="${r-18}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2.5"/>
  <circle cx="${r}" cy="${r}" r="${r-30}" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="1.5" stroke-dasharray="3 7"/>
  <image href="mark-white.png" x="${r*0.52}" y="${r*0.52}" width="${r*0.96}" height="${r*0.96}"/>
  </svg>`;
});
