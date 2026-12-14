#!/usr/bin/env python3
"""uso: python3 tools/curto_mix.py episodios/<curto>   — voz + trilha (abaixa sob a voz) + efeitos com tempo por palavra.
Lê som.json → "mix": {"dur", "vol_musica", "sfx": [[cue, arquivo, vol], ...]}; cue = segundos ou [bloco, palavra, n, desvio].
Arquivo de efeito: nome em audio/sfx do curto, senão "epNN/nome" de outro episódio. Grava audio/mix.wav (48 kHz estéreo)."""
import json, re, subprocess, sys, unicodedata
from pathlib import Path
ep = Path(sys.argv[1]); raiz = ep.parent
S = json.loads((ep / "som.json").read_text()); X = S["mix"]
W = json.loads((ep / "audio" / "words.json").read_text())
norm = lambda s: re.sub(r"[^a-z0-9-]", "", "".join(c for c in unicodedata.normalize("NFD", s.lower()) if unicodedata.category(c) != "Mn"))
def tempo(c):
    if isinstance(c, (int, float)): return float(c)
    b, txt, n, dv = (c + [1, 0])[:4] if len(c) == 2 else (c + [0])[:4]
    l = [w for w in W["words"] if w["block"] == b and norm(w["text"]) == norm(txt)]
    return l[n - 1]["start"] + dv
def arq(n):
    if "/" in n:
        e, k = n.split("/"); d = next(p for p in raiz.iterdir() if p.name.startswith(e.replace("ep", "")))
        return d / "audio" / "sfx" / f"{k}.mp3"
    return ep / "audio" / "sfx" / f"{n}.mp3"
dur = X["dur"]; ini = X.get("inicio", 0.0)  # "inicio": abertura (s) antes da voz; voz e efeitos atrasam, a trilha começa em 0
ent = ["-i", str(ep / "audio" / "voz.wav"), "-i", str(ep / "audio" / "musica.mp3")]
f = [f"[0:a]aresample=48000,aformat=channel_layouts=stereo,adelay={int(ini*1000)}:all=1,asplit=2[v][vk]",
     f"[1:a]aresample=48000,aformat=channel_layouts=stereo,atempo={min(1.0, X.get('fim_musica', dur) / dur):.5f},volume={X['vol_musica']},afade=t=out:st={dur-1.6:.3f}:d=1.6[m0]",
     "[m0][vk]sidechaincompress=threshold=0.03:ratio=4:attack=20:release=350[m]"]
nomes = ["[v]", "[m]"]
for k, (cue, nome, vol) in enumerate(X["sfx"]):
    ent += ["-i", str(arq(nome))]
    t = max(0, tempo(cue) + ini)
    f.append(f"[{k+2}:a]aresample=48000,aformat=channel_layouts=stereo,volume={vol},adelay={int(t*1000)}:all=1[s{k}]"); nomes.append(f"[s{k}]")
f.append(f"{''.join(nomes)}amix=inputs={len(nomes)}:normalize=0:duration=longest,volume={X.get('ganho', 1.0)},alimiter=limit=0.89:level=disabled,atrim=0:{dur:.3f},apad=whole_dur={dur:.3f}[o]")
out = ep / "audio" / "mix.wav"
subprocess.run(["ffmpeg", "-v", "error", "-y", *ent, "-filter_complex", ";".join(f), "-map", "[o]", "-ar", "48000", "-ac", "2", str(out)], check=True)
print(out, dur, len(X["sfx"]), "efeitos")
