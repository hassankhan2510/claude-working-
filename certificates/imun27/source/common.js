// Shared fill-in logic for the IMUN '27 x Cohort Zero certificates.
// URL params: name, kind, no (certificate number), sigA / sigB (signature image paths)
(function(){
  const q=new URLSearchParams(location.search);
  const set=(sel,v)=>document.querySelectorAll(sel).forEach(e=>e.textContent=v);
  if(q.get('name'))set('[data-f=name]',q.get('name'));
  if(q.get('kind'))set('[data-f=kind]',q.get('kind'));
  if(q.get('no'))set('[data-f=no]',q.get('no'));
  for(const k of ['sigA','sigB']){
    const v=q.get(k);if(!v)continue;
    document.querySelectorAll(`[data-sig=${k}]`).forEach(e=>{e.innerHTML=`<img src="${v}" alt="Signature">`;e.classList.add('img')});
  }
  // auto-fit long names to their box
  document.querySelectorAll('[data-f=name]').forEach(e=>{
    let fs=parseFloat(getComputedStyle(e).fontSize);const max=e.parentElement.clientWidth||e.clientWidth;
    while(e.scrollWidth>max&&fs>40){fs-=2;e.style.fontSize=fs+'px'}
  });
  // seals
  document.querySelectorAll('.seal').forEach((el,i)=>{
    const s=+el.dataset.size||200,r=s/2,t=r-26,bg=el.dataset.bg||'#C8102E',fg=el.dataset.fg||'#fff';
    el.innerHTML=`<svg width="${s}" height="${s}" viewBox="0 0 ${s} ${s}" aria-hidden="true">
      <defs><path id="sp${i}" d="M ${r} ${r} m -${t} 0 a ${t} ${t} 0 1 1 ${t*2} 0 a ${t} ${t} 0 1 1 -${t*2} 0"/></defs>
      <circle cx="${r}" cy="${r}" r="${r-3}" fill="${bg}"/>
      <circle cx="${r}" cy="${r}" r="${r-11}" fill="none" stroke="${fg}" stroke-opacity=".5" stroke-width="1.6"/>
      <circle cx="${r}" cy="${r}" r="${r-42}" fill="none" stroke="${fg}" stroke-opacity=".5" stroke-width="1.6"/>
      <text fill="${fg}" font-family="Poppins,sans-serif" font-weight="800" font-size="${s*0.078}" letter-spacing="1">
        <textPath href="#sp${i}" textLength="${2*Math.PI*t-12}" lengthAdjust="spacing">IMUN ’27 · COMMITTEES REVEAL · COHORT ZERO ·</textPath></text>
    </svg><img class="sm" src="${el.dataset.mark||'mark-white.png'}" alt="">`;
  });
})();
