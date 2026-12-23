import subprocess,numpy as np,soundfile as sf
SR=44100
def rd(p,af='anull',ch=2):
    return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-af',af,'-ar',str(SR),'-ac',str(ch),'-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,ch).copy()
B=rd('fundo2.wav','highpass=f=45'); V=rd('sep/04573f0d/orig/vocals.wav'); n=len(B); out=B.copy()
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
L=[("t2/c1z",1.78,1.03,-20.5,.16),("t2/s1b",3.56,1.08,-18,.14),("t2/n1h",7.05,1.08,-19.7,.04),("t2/c2a",15.5,1,-18,.10),("t2/s2c",17.5,1.06,-16.5,.10),("t2/d1a",21.68,1,-20,.05),
("t2/s3c",24.15,1.05,-19,.05),("t2/d2a",28.15,1.05,-18,.08),("t2/n2z",30.7,1.03,-19,.04),("t2/n3z",33.6,1,-19,.04),("t2/s4z",35.8,1.08,-18,.14),("t2/s5i",38.42,1,-18,.14),("t2/n4b",42.55,1,-18.5,.06)]
duck=np.ones(n)
def comp(x):
    x=x/rms(x); w=int(.012*SR); e=np.sqrt(np.convolve((x**2).mean(1),np.hanning(w)/np.hanning(w).sum(),'same'))+1e-9
    g=np.where(e>1.0,(e/1.0)**(-.7),1.0); y=x*g[:,None]; c=2.2; return np.where(abs(y)>c,np.sign(y)*(c+(1-np.exp(-(abs(y)-c)))*.5),y)
def put(x,t,db,w):
    x=comp(x)*1.; x=x*(10**(db/20)/rms(x)); k=int(.03*SR); x[:k]*=np.linspace(0,1,k)[:,None]; y=rev(x,w); i=int(t*SR); y=y[:n-i]; out[i:i+len(y)]+=y
t=np.arange(n)/SR; out=out*(10**(np.interp(t,[5.45,5.7,6.6,7.0,9.95,10.0,11.5,12.0],[0,-7,-7,0,0,-3,-3,0])/20))[:,None]; V0=out; out=np.zeros_like(B)
for k,t,s,db,w in L:
    x=rd(f'{k}.'+('wav' if k[:2]=='t2' else 'mp3'),TR+(f',atempo={s}' if s!=1 else '')); print(k,t,round(t+len(x)/SR,2)); put(x,t,db,w)
r=np.random.default_rng(4); C=np.zeros((int(2.2*SR),2))                       # multidão
for j in range(20):
    x=rd(f'tts/m{j%5+1}.mp3',f'{TR},asetrate=44100*{r.uniform(.88,1.12):.3f},aresample=44100,atempo=1.25,lowpass=f=5000',1)[:,0]; x=x/np.sqrt((x**2).mean()); i=int(r.uniform(0,.09)*SR); p=r.uniform(.2,.8); x=x[:len(C)-i]
    C[i:i+len(x),0]+=x*(1-p); C[i:i+len(x),1]+=x*p
C=C[:int(1.75*SR)]; C[-6000:]*=np.linspace(1,0,6000)[:,None]
sf.write('fala.wav',out,SR); e=np.sqrt(np.convolve((out**2).mean(1),np.ones(8820)/8820,'same')); g=np.clip(e/.03,0,1); g=np.convolve(g,np.hanning(13230)/np.hanning(13230).sum(),'same'); out=out+V0*(1-.42*g)[:,None]
sf.write('pre4.wav',out,SR,subtype='FLOAT')
