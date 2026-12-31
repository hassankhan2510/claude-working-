import numpy as np, random, math, sys
from PIL import Image, ImageDraw, ImageFilter
W,H=2160,2700
def radial(cx,cy,rx,ry):
    y,x=np.mgrid[0:H,0:W].astype(np.float32)
    return np.sqrt(((x-cx)/rx)**2+((y-cy)/ry)**2)
def lerp(a,b,t): return a+(b-a)*t[...,None]
def layer_from(draw_fn, blur):
    im=Image.new('RGB',(W,H),(0,0,0)); d=ImageDraw.Draw(im); draw_fn(d)
    if blur: im=im.filter(ImageFilter.GaussianBlur(blur))
    return np.asarray(im).astype(np.float32)/255
def make(theme, seed, out):
    random.seed(seed)
    if theme=='crimson':
        c0=np.array([0.48,0.03,0.08]); c1=np.array([0.16,0.01,0.03]); c2=np.array([0.03,0.01,0.02])
        gold=[(255,178,52),(255,200,90),(240,150,40)]; accent=[(255,60,80),(230,24,47)]
    else:
        c0=np.array([0.10,0.10,0.14]); c1=np.array([0.04,0.04,0.06]); c2=np.array([0.01,0.01,0.015])
        gold=[(255,176,48),(255,198,86),(235,146,36)]; accent=[(224,24,47),(255,46,69)]
    r=radial(W*0.5,H*0.30,W*0.75,H*0.62)
    t1=np.clip(r,0,1); img=lerp(c0,c1,t1)
    t2=np.clip((r-1)/0.7,0,1); img=lerp(img,c2,t2) if False else img*(1-t2[...,None])+c2*t2[...,None]
    # light beams from top center
    def beams(d):
        for a in [-38,-24,-12,0,12,24,38]:
            ang=math.radians(90+a); L=3400; w=math.radians(3.2)
            p=[(W/2,-80),(W/2+L*math.cos(ang-w),-80+L*math.sin(ang-w)),(W/2+L*math.cos(ang+w),-80+L*math.sin(ang+w))]
            d.polygon(p,fill=(70,48,30) if theme!='crimson' else (90,40,30))
    bl=layer_from(beams,60); fade=np.clip(1-np.mgrid[0:H,0:W][0]/(H*0.75),0,1)[...,None]
    img=img+bl*fade*0.55
    # top spotlight glow
    g=np.clip(1-radial(W*0.5,H*0.22,W*0.45,H*0.22),0,1)**2
    img=img+g[...,None]*(np.array([0.35,0.12,0.08]) if theme=='crimson' else np.array([0.22,0.16,0.08]))
    # bokeh layers
    def bokeh(n,rmin,rmax,ybias,cols,alpha):
        def f(d):
            for _ in range(n):
                y=H*(1-random.random()**ybias)
                x=random.uniform(-100,W+100)
                if y<H*0.7 and 0.22*W<x<0.78*W: x = random.choice([random.uniform(-100,0.22*W), random.uniform(0.78*W,W+100)])
                rr=random.uniform(rmin,rmax); c=random.choice(cols); k=random.uniform(.35,1)*alpha
                d.ellipse([x-rr,y-rr,x+rr,y+rr],fill=tuple(int(v*k) for v in c))
        return f
    img+=layer_from(bokeh(26,80,190,3.0,gold+accent,0.5),40)
    img+=layer_from(bokeh(45,30,80,2.6,gold,0.7),14)
    img+=layer_from(bokeh(40,10,26,2.2,gold+[(255,240,210)],0.85),4)
    # confetti / streamer pieces, upper area, some blurred
    def confetti(blurred):
        def f(d):
            for _ in range(38 if not blurred else 18):
                x=random.uniform(0,W); y=H*random.random()**1.6*0.6
                if 0.2*W<x<0.8*W and y>0.05*H: continue
                s=random.uniform(14,34)*(1.8 if blurred else 1); a=random.uniform(0,math.pi)
                wv,hv=s,s*random.uniform(.3,.55)
                pts=[(x+math.cos(a)*dx-math.sin(a)*dy,y+math.sin(a)*dx+math.cos(a)*dy) for dx,dy in [(-wv,-hv),(wv,-hv),(wv,hv),(-wv,hv)]]
                c=random.choice(gold+gold+[(255,240,220)]+accent)
                d.polygon(pts,fill=c)
        return f
    img+=layer_from(confetti(True),10)*0.55
    cf=layer_from(confetti(False),1.2)
    img=np.maximum(img,cf*0.95)
    # sparkles
    def sparks(d):
        for _ in range(140):
            x=random.uniform(0,W); y=random.uniform(0,H); rr=random.uniform(1.5,4.5)
            d.ellipse([x-rr,y-rr,x+rr,y+rr],fill=random.choice(gold+[(255,255,255)]))
    sp=layer_from(sparks,0); img+=sp*0.9+layer_from(sparks,0)*0  
    img+=np.asarray(Image.fromarray((np.clip(sp,0,1)*255).astype('uint8')).filter(ImageFilter.GaussianBlur(8))).astype(np.float32)/255*1.6
    # vignette
    v=np.clip(radial(W/2,H/2,W*0.85,H*0.8)-0.55,0,1)
    img=img*(1-0.7*v[...,None])
    # tone map
    img=1-np.exp(-img*1.5)
    Image.fromarray((np.clip(img,0,1)*255).astype('uint8')).save(out,quality=92)
make('crimson',7,'crimson.jpg'); make('black',11,'blackgold.jpg')
