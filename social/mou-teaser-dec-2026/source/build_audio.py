import json,subprocess,numpy as np,soundfile as sf,re
E_=json.load(open('edit.json'));SR=48000
def load(c):
    out=subprocess.run(['ffmpeg','-v','error','-i',f'audio/c{c}.wav','-af','highpass=f=85,lowpass=f=13000,afftdn=nr=8:nf=-45','-ar',str(SR),'-ac','1','-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(out,np.float32).copy()
def lufs(x):
    sf.write('/tmp/claude-0/s/027790495883/scratchpad/_l.wav',x,SR)
    r=subprocess.run(['ffmpeg','-v','info','-i','/tmp/claude-0/s/027790495883/scratchpad/_l.wav','-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS',r)[-1])
cache={};pieces=[];t=0.0;marks=[]
for c,a,b in E_['segs']:
    if c not in cache: cache[c]=load(c)
    x=cache[c][int(a*SR):int(b*SR)].copy()
    fi,fo=int(.02*SR),int(.06*SR);x[:fi]*=np.linspace(0,1,fi);x[-fo:]*=np.linspace(1,0,fo)
    pieces.append((t,x));marks.append(round(t,3));t+=b-a
T=t+E_['end'];N=int(T*SR)+SR
sp=np.zeros(N,np.float32)
for t0,x in pieces:
    g=10**((-16-lufs(x))/20);i=int(t0*SR);sp[i:i+len(x)]+=x*g
print('cuts',marks,'speech end',round(t,3),'T',round(T,2))
# music
def mus(off,dur):
    o=subprocess.run(['ffmpeg','-v','error','-ss',str(off),'-t',str(dur),'-i','hitman-kevin-macleod.mp3','-ar',str(SR),'-ac','2','-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(o,np.float32).reshape(-1,2).copy()
mu=np.zeros((N,2),np.float32)
DROP=marks[2];SEC=marks[8]+0.70;ENDT=t
m1=mus(51.98-DROP,SEC+0.05);mu[:len(m1)]+=m1
m2=mus(51.98,E_['end']+0.6);i=int(ENDT*SR);mu[i:i+len(m2)]+=m2[:N-i]
tt=np.arange(N)/SR
def env(points):
    p=np.array(points);return np.interp(tt,p[:,0],p[:,1])
g=env([[0,.55],[DROP-.6,.55],[DROP+.05,.21],[SEC-.5,.21],[SEC,0.0],[ENDT-.01,0],[ENDT,.95],[T-1.6,.85],[T,0]])
# filter sweep before the stop: simple one-pole lowpass with moving cutoff
seg=(tt>SEC-1.0)&(tt<SEC+0.05)
if seg.any():
    idx=np.where(seg)[0];y=np.zeros(2);
    for k in idx:
        fc=8000*np.exp(-5*(tt[k]-(SEC-1.0)));a=np.exp(-2*np.pi*fc/SR);y=a*y+(1-a)*mu[k];mu[k]=y
mu*=g[:,None]
# sfx
rng=np.random.default_rng(7)
def boom(d=1.6,f0=62,f1=32,amp=.9):
    n=int(d*SR);x=np.arange(n)/SR;f=f1+(f0-f1)*np.exp(-x*4);ph=2*np.pi*np.cumsum(f)/SR
    s=np.sin(ph)*np.exp(-x*2.6)*amp;nz=rng.standard_normal(n)*np.exp(-x*30)*.35
    return s+nz
def whoosh(d=.45,amp=.35):
    n=int(d*SR);x=np.arange(n)/SR;w=rng.standard_normal(n);e=np.sin(np.pi*x/d)**2
    # crude bandpass via differences/smoothing
    k=np.ones(12)/12;w=np.convolve(w,k,'same')-np.convolve(w,np.ones(60)/60,'same')
    return w*e*amp*3
def tick(amp=.25,f=2400,d=.05):
    n=int(d*SR);x=np.arange(n)/SR;return np.sign(np.sin(2*np.pi*f*x))*np.exp(-x*90)*amp
def riser(d=2.0,amp=.35):
    n=int(d*SR);x=np.arange(n)/SR;f=200+1800*(x/d)**2;s=np.sin(2*np.pi*np.cumsum(f)/SR)*.25
    w=rng.standard_normal(n);w=np.convolve(w,np.ones(8)/8,'same')
    return (s+w*.6)*(x/d)**2.2*amp
def thud(amp=.8):
    return boom(.6,110,55,amp)
fx=np.zeros(N,np.float32)
def put(t0,s):
    i=int(t0*SR);s=s[:N-i];fx[i:i+len(s)]+=s
sh=lambda c,l:marks[c]+l-E_['segs'][c][1]
put(DROP-0.02,boom(amp=.85));put(DROP-0.02,whoosh(.35,.25))
put(sh(2,0.45),thud(.5))              # Tuesday stamp
put(sh(2,2.25),whoosh())              # CZ x ??? lockup
for k in range(10): put(sh(2,2.35)+k*0.07,tick(.06,1800+300*(k%3)))
put(sh(3,1.6),whoosh(.5,.28))         # route
put(sh(3,4.5),tick(.2,1400,.12))
for l in (0.3,1.75,2.85,4.25): put(sh(4,l),tick(.14,2000,.06))
put(sh(5,6.25),tick(.18,1600,.08))
for l in (1.55,2.5,3.0): put(sh(7,l),tick(.14,2200,.06))
put(sh(8,0.5),whoosh(.4,.25))
put(sh(8,1.1),thud(.55))               # SECRET stamp
put(ENDT-2.0,riser(2.0,.17))
put(ENDT-0.02,boom(2.2,70,30,1.0))
mix=np.stack([sp,sp],1)+mu+np.stack([fx,fx],1)
sf.write('mix_raw.wav',mix.astype(np.float32),SR,subtype='FLOAT')
def db(x):return 20*np.log10(np.sqrt(np.mean(x**2))+1e-9)
for a,b,n in [(0,3.6,'A'),(3.6,10.9,'B'),(10.9,19.6,'D'),(26,33,'E'),(43.9,44.6,'H1'),(44.6,47.3,'H2'),(47.3,51,'END')]:
    i,j=int(a*SR),int(b*SR);print(n,'speech %.1f'%db(sp[i:j]),'music %.1f'%db(mu[i:j]),'fx %.1f'%db(fx[i:j]))
json.dump({'marks':marks,'T':round(T,3),'drop':DROP,'sec':SEC,'endt':ENDT},open('timing.json','w'))
