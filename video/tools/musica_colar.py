"""Trilha por COLAGEM: monta audio/musica.mp3 com trechos das trilhas já geradas de outros episódios
(quando não há crédito para gerar uma trilha nova). Receita em som.json:
  "musica": { ..., "colagem": [ {"t": 0, "de": "07-juizo-final", "ini": 0}, {"t": 15.4, "de": "...", "ini": 19.6, "g": 1.5}, ... ], "xfade": 0.5 }
Cada trecho toca do seu `t` até o `t` do próximo (crossfade de `xfade` s). Cada fonte é nivelada pelo RMS da faixa inteira; `g` é ganho extra do trecho.
uso: python3 tools/musica_colar.py episodios/<slug>"""
import json, subprocess, sys
from pathlib import Path
import numpy as np

SR = 44100
ep = Path(sys.argv[1]); S = json.loads((ep / "som.json").read_text())
rec = S["musica"]["colagem"]; xf = S["musica"].get("xfade", 0.5)
total = sum(s["ms"] for s in S["musica"]["secoes"]) / 1000
cache = {}
def fonte(slug):
    if slug not in cache:
        raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(ep.parent / slug / "audio" / "musica.mp3"), "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
        a = np.frombuffer(raw, dtype=np.float32).reshape(-1, 2).copy()
        rms = np.sqrt(np.mean(a ** 2)) or 1.0
        cache[slug] = a * (0.09 / rms)
    return cache[slug]

out = np.zeros((int(total * SR) + SR, 2), dtype=np.float32)
for i, r in enumerate(rec):
    fim = rec[i + 1]["t"] if i + 1 < len(rec) else total + 0.5
    a = fonte(r["de"]); pre = xf / 2 if i else 0; pos = xf / 2 if i + 1 < len(rec) else 0
    d0 = int((r["t"] - pre) * SR); n = int((fim + pos - r["t"] + pre) * SR); s0 = max(0, int((r["ini"] - pre) * SR))
    seg = a[s0:s0 + n] * r.get("g", 1.0); n = len(seg); k = int(xf * SR)
    if i: seg[:k] *= np.sin(np.linspace(0, np.pi / 2, k))[:, None]
    if pos: seg[-k:] *= np.cos(np.linspace(0, np.pi / 2, k))[:, None]
    out[d0:d0 + n] += seg[:len(out) - d0]
out = np.clip(out[:int(total * SR)], -1, 1)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ac", "2", "-ar", str(SR), "-i", "-", "-b:a", "192k", str(ep / "audio" / "musica.mp3")], input=out.tobytes(), check=True)
print("musica colada", round(total, 2), "s", len(rec), "trechos")
