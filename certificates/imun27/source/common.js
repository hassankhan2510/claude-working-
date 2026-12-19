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
  // ---- logo bar: any number of logos, optically balanced ----
  // ?logos=cz,imun,path/to/a.png,p   (p = empty placeholder slot)
  const LOGO={cz:'logo-cz.png',czw:'logo-cz-white.png',imun:'logo-imun.png'};
  const css=document.createElement('style');
  css.textContent=`.lbar{display:flex;align-items:center}
  .lbar .ls{display:flex;align-items:center;justify-content:center;position:relative;flex:none}
  .lbar .ls+.ls:before{content:"";position:absolute;left:calc(var(--gap)/-2);top:50%;height:64%;transform:translateY(-50%);width:1.5px;background:var(--sep,#DCD6DD)}
  .lbar .ls img{display:block}
  .lbar .ph{display:flex;align-items:center;justify-content:center;border:2px dashed var(--phc,#C9C2CB);border-radius:14px;
    color:var(--phc,#B5ADB8);font:700 13px/1.25 Poppins,sans-serif;letter-spacing:.18em;text-align:center}`;
  document.head.appendChild(css);
  const bars=[...document.querySelectorAll('.lbar')];
  const loads=[];
  bars.forEach(bar=>{
    const list=(q.get('logos')||bar.dataset.logos||'cz,imun').split(',').map(s=>s.trim()).filter(Boolean);
    const H=+bar.dataset.h||100, A=H*H*(+bar.dataset.area||1.5), MW=+bar.dataset.w||H*2.8, gap=+bar.dataset.gap||64;
    bar.style.setProperty('--gap',gap+'px');bar.style.gap=gap+'px';
    bar.innerHTML='';
    list.forEach(k=>{
      const s=document.createElement('div');s.className='ls';bar.appendChild(s);
      if(k==='p'){const ph=document.createElement('div');ph.className='ph';ph.innerHTML='PARTNER<br>LOGO';
        ph.dataset.ar=1.7;s.appendChild(ph);return}
      const img=new Image();img.alt='';s.appendChild(img);
      loads.push(new Promise(r=>{img.onload=img.onerror=r}));img.src=LOGO[k]||k;
    });
    bar._fit=()=>{
      // area-balanced sizing so wide wordmarks and round emblems carry equal weight
      const sizeAll=f=>bar.querySelectorAll('.ls>*').forEach(el=>{
        const ar=el.tagName==='IMG'?(el.naturalWidth/el.naturalHeight||1):+el.dataset.ar;
        let h=Math.min(H,Math.sqrt(A/ar)),w=h*ar;if(w>MW){w=MW;h=w/ar}
        el.style.height=h*f+'px';el.style.width=w*f+'px';
      });
      sizeAll(1);
      const avail=bar.clientWidth;
      const g=gap*(list.length-1),tot=[...bar.children].reduce((t,c)=>t+c.firstChild.getBoundingClientRect().width,0)+g;
      if(avail&&tot>avail)sizeAll(Math.max(.4,(avail-g)/(tot-g)));
    };
  });
  Promise.all(loads).then(()=>{bars.forEach(b=>b._fit());document.body.dataset.ready=1});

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
