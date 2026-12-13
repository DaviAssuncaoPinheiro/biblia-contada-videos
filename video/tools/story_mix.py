#!/usr/bin/env python3
"""uso: python3 tools/story_mix.py <pasta-do-story>   (ex.: stories-01-site)
Monta o áudio de cada story (um arquivo por bloco da narração): respiro + voz + cama de música + efeitos.
Lê episodios/<pasta>/som.json e audio/words.json; grava audio/story_<n>.wav (48 kHz estéreo)."""
import json, subprocess, sys, unicodedata, re
from pathlib import Path

ep = Path(__file__).resolve().parent.parent / "episodios" / sys.argv[1]
som = json.loads((ep / "som.json").read_text())
W = json.loads((ep / "audio" / "words.json").read_text())
raiz = ep.parent
norm = lambda s: re.sub(r"[^a-z0-9-]", "", "".join(c for c in unicodedata.normalize("NFD", s.lower()) if unicodedata.category(c) != "Mn"))

def tempo(bloco, cue):
    """cue = segundos (número) ou [palavra, n, desvio]"""
    if isinstance(cue, (int, float)): return float(cue)
    txt, n, dv = (cue + [1, 0])[:3] if len(cue) == 1 else (cue + [0])[:3]
    b = next(x for x in W["blocks"] if x["id"] == bloco)
    l = [w for w in W["words"] if w["block"] == bloco and norm(w["text"]) == norm(txt)]
    return l[n - 1]["start"] - b["start"] + som["respiro"] + dv

for i, b in enumerate(W["blocks"]):
    bid = b["id"]; cfg = som["stories"][bid]
    dur = round((som["respiro"] + b["end"] - b["start"] + som["cauda"]) * 30) / 30
    ent = ["-i", str(ep / "audio" / "voz" / f"{bid}.wav"), "-ss", str(cfg["musica_de"]), "-t", str(dur + 0.1), "-i", str(raiz / som["musica"])]
    f = [f"[0:a]aresample=48000,aformat=channel_layouts=stereo,adelay={int(som['respiro']*1000)}:all=1,volume={som['vol_voz']}[v]",
         f"[1:a]aresample=48000,aformat=channel_layouts=stereo,volume={som['vol_musica']},afade=t=in:d=0.35,afade=t=out:st={dur-0.7:.3f}:d=0.7[m]"]
    nomes = ["[v]", "[m]"]
    for k, (cue, nome, vol) in enumerate(cfg["sfx"]):
        ent += ["-i", str(raiz / som["sfx_pasta"] / f"{nome}.mp3")]
        t = max(0, tempo(bid, cue))
        f.append(f"[{k+2}:a]aresample=48000,aformat=channel_layouts=stereo,volume={vol},adelay={int(t*1000)}:all=1[s{k}]")
        nomes.append(f"[s{k}]")
    f.append(f"{''.join(nomes)}amix=inputs={len(nomes)}:normalize=0:duration=longest,volume={som.get('ganho_final', 1)},alimiter=limit=0.89:level=disabled,atrim=0:{dur:.4f},apad=whole_dur={dur:.4f}[o]")
    out = ep / "audio" / f"story_{i+1}.wav"
    subprocess.run(["ffmpeg", "-v", "error", "-y", *ent, "-filter_complex", ";".join(f), "-map", "[o]", "-ar", "48000", "-ac", "2", str(out)], check=True)
    print(out.name, f"{dur:.3f}s", len(cfg["sfx"]), "efeitos")
