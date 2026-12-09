import subprocess, numpy as np, sys
SR=48000; SP="/tmp/claude-0/s/886698550410/scratchpad/"
src=sys.argv[1]; out=sys.argv[2]
def load(p, af=None):
    cmd=["ffmpeg","-v","error","-i",p]+(["-af",af] if af else [])+["-f","f32le","-ac","2","-ar",str(SR),"-"]
    return np.frombuffer(subprocess.run(cmd,capture_output=True,check=True).stdout,np.float32).reshape(-1,2).copy()
T=load(src)
s=lambda a,b: T[int(round(a*SR)):int(round(b*SR))].copy()
def fades(x, fi=0.0, fo=0.0):
    if fi: n=int(fi*SR); x[:n]*=np.linspace(0,1,n)[:,None]
    if fo: n=int(fo*SR); x[-n:]*=np.linspace(1,0,n)[:,None]
    return x
XF=int(0.03*SR)
def join(a,b,xf=XF):
    w=np.linspace(0,1,xf)[:,None]
    return np.concatenate([a[:-xf], a[-xf:]*(1-w)+b[:xf]*w, b[xf:]])
# A: 0-62.0 (+xf tail)
A=s(0,62.0+0.03)
B=s(64.25,74.0+0.03)          # breakdown -> DROP (T66.0 -> F63.75) -> run
B2=s(70.0,71.6)                # 2 more bars of run (on-bar jump 74.0 -> 70.0)
F=join(A,B); F=join(F,B2)
F=F[:int(73.30*SR)]; F=fades(F,fo=0.07)   # hard stop at 73.30
# C: near-silence: quiet tail T75.4-77.2 stretched to fill 73.30-78.37, -8 dB
import tempfile, os
tmp=SP+"_tail.wav"
seg=s(75.4,77.2)
subprocess.run(["ffmpeg","-v","error","-y","-f","f32le","-ar",str(SR),"-ac","2","-i","-",tmp],input=seg.astype(np.float32).tobytes(),check=True)
need=78.37-73.30
C=load(tmp, af=f"atempo=0.5,atempo={1.8/need/0.5:.5f}")
C=C[:int(need*SR)]
if len(C)<int(need*SR): C=np.concatenate([C,np.zeros((int(need*SR)-len(C),2),np.float32)])
C*=10**(-8/20); C=fades(C,fi=0.25)
F=np.concatenate([F,C])
D=s(77.34-0.04, 93.0+0.04)   # aftermath boom on 'chao' (F78.42) ... anthem
F=join(F,D,int(0.04*SR))
E=s(92.0, 99.0)               # +1 compasso no final: o acorde segura ate ~97 s
F=join(F,E,int(0.04*SR))[:int(98.54*SR)]
print("len",len(F)/SR)
pcm=(np.clip(F,-1,1)*32767).astype("<i2").tobytes()
subprocess.run(["ffmpeg","-v","error","-y","-f","s16le","-ar",str(SR),"-ac","2","-i","-","-c:a","libmp3lame","-b:a","192k",out],input=pcm,check=True)
