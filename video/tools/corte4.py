"""Áudio do corte vertical (ep. 4, item 5): gancho novo + trecho do mix + cartela final. Saída: audio/corte/corte.wav
uso: python3 tools/corte4.py"""
import json, re, subprocess
from pathlib import Path

A = Path("episodios/04-como-vai-ser-o-ceu/audio"); C = A / "corte"
G, S0, S1, FIM = 4.4, 182.1, 234.4, 2.6          # gancho, trecho do mix [S0,S1], cartela final
NAO = 0.15 + 3.396                                 # "não" do gancho (alinhamento / 1.06)
SFX = A / "sfx"

def lufs(p, a=None, b=None):
    cut = ["-ss", str(a), "-to", str(b)] if a is not None else []
    o = subprocess.run(["ffmpeg", "-hide_banner", "-nostats"] + cut + ["-i", str(p), "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
    return float(re.findall(r"I:\s+(-?[\d.]+) LUFS", o)[-1])

# a fala do gancho fica no mesmo volume da narração dentro do mix
alvo = lufs(A / "mix.wav", 182.4, 189.1)
voz = lufs(C / "gancho.wav")
ganho = alvo - voz + 0.5
fc = (
    f"[0]volume={ganho:.2f}dB,adelay=150|150[v];"
    f"[1]atrim=188.0:192.4,asetpts=PTS-STARTPTS,volume={alvo - 16:.1f}dB,afade=t=in:d=0.3,afade=t=out:st=3.9:d=0.5[m];"
    f"[3]volume=-6dB,adelay={int(NAO * 1000)}|{int(NAO * 1000)}[st];"
    f"[v][m][st]amix=inputs=3:normalize=0:duration=longest,apad,atrim=0:{G}[g];"
    f"[2]atrim={S0}:{S1},asetpts=PTS-STARTPTS,afade=t=in:d=0.15[mid];"
    f"[1]atrim={S1}:{S1 + FIM},asetpts=PTS-STARTPTS,volume=-12dB,afade=t=out:st=0.9:d=1.7[e0];"
    f"[4]volume=-14dB[pp];[e0][pp]amix=inputs=2:normalize=0:duration=first[e];"
    f"[g][mid][e]concat=n=3:v=0:a=1,aresample=48000[o]"
)
ins = [C / "gancho.wav", A / "musica.mp3", A / "mix.wav", SFX / "carimbo_forte.mp3", SFX / "pop.mp3"]
cmd = ["ffmpeg", "-v", "error", "-y"]
for p in ins: cmd += ["-i", str(p)]
subprocess.run(cmd + ["-filter_complex", fc, "-map", "[o]", "-ac", "2", str(C / "bruto.wav")], check=True)
# loudness final -14 LUFS, pico <= -1 dBTP
I = lufs(C / "bruto.wav")
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(C / "bruto.wav"), "-af", f"volume={-14 - I:.2f}dB,alimiter=limit=0.85:level=false", "-ar", "48000", str(C / "corte.wav")], check=True)
print(json.dumps({"alvo_fala": alvo, "gancho_bruto": voz, "ganho": round(ganho, 2), "lufs_final": lufs(C / "corte.wav"), "dur": G + (S1 - S0) + FIM}))
