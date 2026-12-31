import numpy as np
from PIL import Image
W,H=2160,2700
y,x=np.mgrid[0:H,0:W].astype(np.float32)
cx,cy,R=W/2,940,690
d=np.sqrt((x-cx)**2+(y-cy)**2); ang=np.arctan2(y-cy,x-cx)
# brightness varies around ring: hot at top-right
hot=0.35+0.65*(0.5+0.5*np.cos(ang-(-np.pi/3)))**2.2
def g(s): return np.exp(-((d-R)/s)**2)
core=g(3.2)*hot; bloom1=g(14)*hot; bloom2=g(60)*hot; bloom3=g(220)
def make(theme,out):
    rng=np.random.default_rng(3)
    if theme=='black':
        base=np.zeros((H,W,3),np.float32)+np.array([0.035,0.035,0.045])
        # floor horizon glow
        hz=np.exp(-((y-H*1.02)/420)**2)*np.exp(-((x-cx)/1100)**2)
        red=np.array([1.0,0.12,0.2])
        img=base+hz[...,None]*red*0.35
        img+=bloom3[...,None]*red*0.10+bloom2[...,None]*red*0.7+bloom1[...,None]*red*1.3+core[...,None]*np.array([1.0,0.82,0.84])*2.0
        # inner disc darker
        inner=np.clip((R-d)/R,0,1)
        img*= (1-0.35*inner[...,None]**0.5)
    else:
        top=np.array([0.86,0.08,0.18]); bot=np.array([0.55,0.03,0.09])
        t=(y/H)[...,None]; img=top*(1-t)+bot*t
        vig=np.clip(np.sqrt(((x-cx)/(W*0.8))**2+((y-cy)/(H*0.75))**2)-0.4,0,1)[...,None]
        img*=1-0.45*vig
        wh=np.array([1.0,0.92,0.92])
        img+=bloom3[...,None]*np.array([1,.3,.35])*0.12+bloom2[...,None]*wh*0.25+bloom1[...,None]*wh*0.6+core[...,None]*wh*1.2
    img=1-np.exp(-img*1.6) if theme=='black' else np.clip(img,0,1)
    img+=rng.normal(0,0.012,(H,W,1)).astype(np.float32)
    Image.fromarray((np.clip(img,0,1)*255).astype('uint8')).save(out,quality=94)
make('black','ring-black.jpg'); make('red','ring-red.jpg')
