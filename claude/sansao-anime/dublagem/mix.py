import subprocess,numpy as np,soundfile as sf
SR=44100
def rd(p,af='anull',ch=2):
    return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-af',af,'-ar',str(SR),'-ac',str(ch),'-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,ch).copy()
B=rd('sep/04573f0d/orig/no_vocals.wav'); V=rd('sep/04573f0d/orig/vocals.wav'); n=len(B); out=B.copy()
def env(a,b,f=.06):
    t=np.arange(n)/SR; return np.clip(np.minimum((t-a)/f,(b-t)/f),0,1)[:,None]
for a,b in ((10.05,11.0),(12.5,14.3),(39.6,41.4)): out+=V*env(a,b)          # gritos e rugidos originais
TR='silenceremove=start_periods=1:start_threshold=-42dB,areverse,silenceremove=start_periods=1:start_threshold=-42dB,areverse'
rms=lambda x:np.sqrt((x[np.abs(x).max(1)>.01]**2).mean())
def rev(x,w,d=.9):                                                            # sala de pedra
    r=np.random.default_rng(1); L=int(SR*d); ir=r.normal(size=(L,2))*np.exp(-np.arange(L)/(SR*d/6))[:,None]; ir/=np.sqrt((ir**2).sum(0))
    y=np.zeros((len(x)+L,2)); N=len(y)+L
    for c in (0,1): y[:,c]=np.fft.irfft(np.fft.rfft(x[:,c],N)*np.fft.rfft(ir[:,c],N),N)[:len(y)]
    y*=w; y[:len(x)]+=x; return y
L=[('c1a',1.15,1.1,-20,.28),('s1a',3.6,1.12,-22,.18),('n1a',7.5,1,-20,.05),('c2a',15.6,1,-20,.10),('s2a',17.62,1,-18,.10),('d1a',21.72,1,-23,.08),
('s3b',24.4,1.08,-22,.07),('x1',28.3,1,-18.5,.05),('n2a',30.95,1.1,-20,.05),('n3a',33.62,1,-20,.05),('s4a',36.15,1.12,-20,.2),('s5a',38.25,1.05,-17,.25),('n4a',42.68,1,-20,.08)]
def put(x,t,db,w):
    x=x*(10**(db/20)/rms(x)); y=rev(x,w); i=int(t*SR); y=y[:n-i]; out[i:i+len(y)]+=y
for k,t,s,db,w in L:
    x=rd(f'tts/{k}.mp3',TR+(f',atempo={s}' if s!=1 else '')); print(k,t,round(t+len(x)/SR,2)); put(x,t,db,w)
r=np.random.default_rng(4); C=np.zeros((int(2.2*SR),2))                       # multidão
for j in range(20):
    x=rd(f'tts/m{j%5+1}.mp3',f'{TR},asetrate=44100*{r.uniform(.88,1.12):.3f},aresample=44100,atempo=1.25,lowpass=f=5000',1)[:,0]; x=x/np.sqrt((x**2).mean()); i=int(r.uniform(0,.09)*SR); p=r.uniform(.2,.8); x=x[:len(C)-i]
    C[i:i+len(x),0]+=x*(1-p); C[i:i+len(x),1]+=x*p
C=C[:int(1.75*SR)]; C[-6000:]*=np.linspace(1,0,6000)[:,None]; put(C,.05,-23,.45)
sf.write('pre.wav',out,SR,subtype='FLOAT')
