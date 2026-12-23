"""Compara as notas do painel cego (espectadores simulados) e a lista de sinais do molde com as views reais do canal.
uso: python3 tools/regua/calibra.py <mapa.json> <painel_1.json> [...]"""
import json, sys, statistics as st
from pathlib import Path
A = Path(__file__).parent; V = json.loads((A / "views_mil.json").read_text())
M = json.loads(Path(sys.argv[1]).read_text()); P = [json.loads(Path(p).read_text()) for p in sys.argv[2:]]
def rank(x):
    o = sorted(x); return [o.index(v) + (o.count(v) - 1) / 2 for v in x]
def rho(x, y):
    a, b = rank(x), rank(y); ma, mb = st.mean(a), st.mean(b)
    n = sum((p - ma) * (q - mb) for p, q in zip(a, b)); d = (sum((p - ma) ** 2 for p in a) * sum((q - mb) ** 2 for q in b)) ** .5
    return n / d if d else 0
R = {}
for c, k in M.items():
    t = [p[c][x] for p in P for x in "abc"]; R[k] = [st.mean(z[i] for z in t) for i in range(4)]
ks = [k for k in V if k in R]; vv = [V[k] for k in ks]
for i, n in enumerate(["pulo", "fica", "envio", "espanto"]): print(f"{n:8s} correlação com as views reais: {rho([R[k][i] for k in ks], vv):+.2f}")
nota = lambda k: R[k][1] / 2 + R[k][2] + R[k][3] / 2 - R[k][0] / 2
print("nota somada:", f"{rho([nota(k) for k in ks], vv):+.2f}", "(n =", len(ks), ")")
for k in sorted(R, key=nota, reverse=True): print(f"{nota(k):6.1f}  pulo {R[k][0]:4.0f} fica {R[k][1]:4.0f}s envio {R[k][2]:4.0f} espanto {R[k][3]:4.0f} | {V.get(k,'ideia nova')} | {k}")
