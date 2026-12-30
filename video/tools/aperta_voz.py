"""Aperta os silêncios da narração já gravada (sem gastar crédito) e corrige o tempo das palavras pela energia da voz.
Uso: python3 tools/aperta_voz.py episodios/<slug>   (rodar depois de voz.py; pode repetir)
roteiro.json (opcional) "aperto": {"dentro": 0.32, "fim": 0.30, "por_bloco": {"C3": 0.45}, "palavras": {"B3:pé": 27.08}}
- dentro = maior pausa dentro do bloco; fim = maior pausa entre blocos; por_bloco = pausa depois daquele bloco; palavras = início medido à mão (tempo antes do aperto)."""
import json, subprocess, sys
import numpy as np
ep = sys.argv[1]; A = ep + "/audio/"; SR = 48000
cfg = json.load(open(ep + "/roteiro.json")).get("aperto", {}); W = json.load(open(A + "words.json"))
if W.get("apertado"): sys.exit("já apertado (rode voz.py de novo para recomeçar)")
x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", A + "voz.wav", "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout, np.float32).copy()
h = SR // 100; r = 20 * np.log10(np.sqrt(np.mean(x[: len(x) // h * h].reshape(-1, h) ** 2, 1)) + 1e-7); on = r > np.percentile(r, 95) - 32
v, i = [], 0
while i < len(on):
    j = i
    while j < len(on) and not on[j]: j += 1
    if j - i >= 5: v.append((i / 100, j / 100))
    i = max(j, i) + 1
B = W["blocks"]; fimv = max(b["end"] for b in B)
for q in W["words"]:
    k = f"{q['block']}:{q['text'].strip('.,:!?').lower()}"
    if k in cfg.get("palavras", {}): q["start"] = cfg["palavras"][k]; continue
    for a, b in v:
        if a - .02 <= q["start"] < b and b - q["start"] < .2: q["start"] = round(b, 3)
cortes = []
for a, b in v:
    if b >= fimv - .05 and a > B[-1]["start"] and b > len(x) / SR - .3: continue  # silêncio final: é da cena
    nx = next((k for k, bl in enumerate(B) if k and a < bl["start"] + .03 and b > bl["start"] - .06), None)
    alvo = cfg.get("dentro", .32) if nx is None else cfg.get("por_bloco", {}).get(B[nx - 1]["id"], cfg.get("fim", .30))
    if b - a > alvo + .02: c = (b - a) - alvo; m = a + min(.14, alvo / 2); cortes.append((m, m + c))
def T(t): return round(t - sum(min(max(t - a, 0), b - a) for a, b in cortes), 3)
f = int(.008 * SR); partes, p = [], 0
for a, b in cortes + [(len(x) / SR, 0)]:
    s = x[p:int(a * SR)].copy(); s[:f] *= np.linspace(0, 1, f) if p else 1; s[-f:] *= np.linspace(1, 0, f); partes.append(s); p = int(b * SR)
y = np.concatenate(partes); antes = W["total"]
for q in W["words"]: q["start"], q["end"] = T(q["start"]), T(q["end"])
for b in B:
    for k in ("start", "end", "speechStart", "speechEnd"):
        if k in b: b[k] = T(b[k])
W["total"] = round(len(y) / SR, 3); W["apertado"] = True
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-ac", str(2 if len(sys.argv) > 2 else 1), A + "voz.wav"], input=y.astype("<f4").tobytes(), check=True)
json.dump(W, open(A + "words.json", "w"), ensure_ascii=False, indent=1); print(f"{antes} s -> {W['total']} s, {len(cortes)} cortes")
