"""Gera audio/words.json ESTIMADO (sem gastar crédito) para animar antes da narração existir.
O ritmo é ajustado nas narrações reais do Victor Power (eps. 25, 26 e 27). Quando a voz real for gerada (tools/voz.py),
o words.json é substituído e as cenas se reajustam sozinhas, porque os cortes são presos às palavras.
uso: python3 tools/voz_estimada.py episodios/<slug> [--base=slug1,slug2,slug3] | --teste   (--base: narrações reais usadas no ajuste; nos curtos a 1,25x, usar curtos)"""
import json, sys
from pathlib import Path
import numpy as np
EP = Path(__file__).parent.parent / "episodios"
VOG = "aeiouáéíóúâêôãõàü"
def feats(t):
    n = t.lower(); sil = sum(1 for i, c in enumerate(n) if c in VOG and (i == 0 or n[i - 1] not in VOG))
    return [1, max(1, sil), sum(c.isalpha() for c in n), t[-1] in ",;" , t[-1] == ":", t[-1] in ".!?", t[-1] == "…"]
def dados(s):
    W = json.loads((EP / s / "audio/words.json").read_text()); X, Y = [], []
    for b in W["blocks"]:
        ws = [w for w in W["words"] if w["block"] == b["id"]]
        for i, w in enumerate(ws[:-1]): X.append(feats(w["text"])); Y.append(ws[i + 1]["start"] - w["start"])
    return np.array(X, float), np.array(Y)
def ajusta(ss):
    D = [dados(s) for s in ss]; return np.linalg.lstsq(np.vstack([d[0] for d in D]), np.concatenate([d[1] for d in D]), rcond=None)[0]
T = ["25-quem-ja-morreu", "26-como-e-o-inferno", "27-nao-vai-existir-no-ceu"]
if sys.argv[1] == "--teste":
    c = ajusta(T[:2]); X, Y = dados(T[2]); print(f"ep27 sem ter sido usado no ajuste: real {Y.sum():.1f}s, estimado {(X @ c).sum():.1f}s, erro por palavra {np.abs(X @ c - Y).mean():.2f}s"); sys.exit()
BASE = next((a[7:].split(",") for a in sys.argv if a.startswith("--base=")), T); c = ajusta(BASE); ep = Path(sys.argv[1]); R = json.loads((ep / "roteiro.json").read_text()); t = 0; words = []; blocks = []
real = json.loads((EP / T[2] / "audio/words.json").read_text())
for i, b in enumerate(R["blocos"]):
    t += b.get("silencio_antes", R["silencio_padrao"]) if i else 0; t0 = t
    if b["id"] == "C2" and b["texto"].startswith("Não é uma Bíblia comum"):  # CTA já gravado: tempos reais
        rb = next(x for x in real["blocks"] if x["id"] == "C2")
        for w in real["words"]:
            if w["block"] == "C2": words.append({**w, "start": round(w["start"] - rb["start"] + t0, 3), "end": round(w["end"] - rb["start"] + t0, 3)})
        t = t0 + rb["end"] - rb["start"]
    else:
        for tk in b["texto"].split():
            f = feats(tk); d = max(0.09, float(np.dot(f, c))); fala = max(0.08, float(np.dot([*f[:3], 0, 0, 0, 0], c)))
            words.append({"text": tk, "start": round(t, 3), "end": round(t + min(fala, d), 3), "block": b["id"]}); fim = t + fala + 0.12; t += d
        t = fim
    blocks.append({"id": b["id"], "start": round(t0, 3), "end": round(t, 3), "speechStart": round(t0, 3), "speechEnd": round(t, 3)})
(ep / "audio").mkdir(exist_ok=True); tot = t + R.get("silencio_final", 0.2)
(ep / "audio/words.json").write_text(json.dumps({"total": round(tot, 3), "estimado": True, "blocks": blocks, "words": words}, ensure_ascii=False, indent=1))
(ep / "PALAVRAS.txt").write_text("\n".join(f"{b['id']} [{b['start']:.2f}–{b['end']:.2f}] " + " ".join(f"{w['text']}@{w['start']:.2f}" for w in words if w["block"] == b["id"]) for b in blocks))
novo = sum(len(b["texto"]) for b in R["blocos"] if b["id"] != "C2"); print(f"{int(tot//60)}:{int(tot%60):02d} estimado · {novo} caracteres novos ≈ {novo*0.425:.0f} créditos")
