#!/usr/bin/env python3
"""uso: python3 tools/story_unico_mix.py <pasta>   (ex.: stories-02-site)
Story único (vários blocos de narração num vídeo só): respiro + voz.wav inteira + trilha (audio/musica.mp3) + efeitos.
Lê episodios/<pasta>/som.json ("batidas": [[cue, sfx, volume]], cue = segundos do story ou [bloco, palavra, n, desvio])
e audio/words.json; grava audio/story.wav (48 kHz estéreo) e public/stories/<pasta sem 'stories-'>/mix.wav."""
import json, re, shutil, subprocess, sys, unicodedata
from pathlib import Path

base = Path(__file__).resolve().parent.parent
ep = base / "episodios" / sys.argv[1]
som = json.loads((ep / "som.json").read_text())
W = json.loads((ep / "audio" / "words.json").read_text())
norm = lambda s: re.sub(r"[^a-z0-9-]", "", "".join(c for c in unicodedata.normalize("NFD", s.lower()) if unicodedata.category(c) != "Mn"))
R = som["respiro"]

def tempo(cue):
    if isinstance(cue, (int, float)): return float(cue)
    b, txt, n, dv = (cue + [1, 0])[:4] if len(cue) == 2 else (cue + [0])[:4]
    l = [w for w in W["words"] if w["block"] == b and norm(w["text"]) == norm(txt)]
    return l[n - 1]["start"] + R + dv

fim = W["blocks"][-1]["end"]
dur = round((R + fim + som["cauda"]) * 30) / 30
ent = ["-i", str(ep / "audio" / "voz.wav"), "-i", str(ep / "audio" / "musica.mp3")]
f = [f"[0:a]aresample=48000,aformat=channel_layouts=stereo,adelay={int(R*1000)}:all=1,volume={som['vol_voz']}[v]",
     f"[1:a]aresample=48000,aformat=channel_layouts=stereo,volume={som['vol_musica']},afade=t=in:d=0.25,afade=t=out:st={dur-0.9:.3f}:d=0.9[m]"]
nomes = ["[v]", "[m]"]
for k, (cue, nome, vol) in enumerate(som["batidas"]):
    ent += ["-i", str(base / "episodios" / som["sfx_pasta"] / f"{nome}.mp3")]
    f.append(f"[{k+2}:a]aresample=48000,aformat=channel_layouts=stereo,volume={vol},adelay={int(max(0, tempo(cue))*1000)}:all=1[s{k}]")
    nomes.append(f"[s{k}]")
f.append(f"{''.join(nomes)}amix=inputs={len(nomes)}:normalize=0:duration=longest,volume={som.get('ganho_final', 1)},alimiter=limit=0.89:level=disabled,atrim=0:{dur:.4f},apad=whole_dur={dur:.4f}[o]")
out = ep / "audio" / "story.wav"
subprocess.run(["ffmpeg", "-v", "error", "-y", *ent, "-filter_complex", ";".join(f), "-map", "[o]", "-ar", "48000", "-ac", "2", str(out)], check=True)
pub = base / "public" / "stories" / sys.argv[1].replace("stories-", "")
pub.mkdir(parents=True, exist_ok=True); shutil.copy(out, pub / "mix.wav")
print(out.name, f"{dur:.3f}s", f"{round(dur*30)} quadros", len(som["batidas"]), "efeitos")
