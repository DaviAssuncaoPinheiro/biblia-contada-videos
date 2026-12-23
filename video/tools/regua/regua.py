"""Régua do molde: mede sinais objetivos do roteiro + narração. NÃO prevê views (ver claude/regua-viral.md); serve de checagem antes de renderizar.
uso: python3 tools/regua/regua.py            (todos os episódios com views conhecidas + teste fora da amostra)
     python3 tools/regua/regua.py <slug> ..  (só estes, com os pontos que faltam)"""
import json, re, sys, statistics as st
from pathlib import Path
A = Path(__file__).parent; EP = A.parent.parent / "episodios"; V = json.loads((A / "views_mil.json").read_text())
def mede(s):
    R = json.loads((EP / s / "roteiro.json").read_text()); W = json.loads((EP / s / "audio/words.json").read_text())
    T = W["total"]; sb = {b["id"]: b["start"] for b in W["blocks"]}; tx = {b["id"]: b["texto"] for b in R["blocos"]}
    ate = lambda t: " ".join(w["text"] for w in W["words"] if w["start"] < t).lower()
    hook = " ".join(tx[i] for i in tx if sb[i] < 30).lower(); fim = " ".join(tx[i] for i in tx if sb[i] > T * .75).lower(); tudo = " ".join(tx.values()).lower()
    tit = (R["titulo"] + " " + ate(6)).lower()
    d = {
        "negação nos 6 s": bool(re.search(r"\bnão\b|\bnem\b|esquece", ate(6))),
        "assunto Deus/Jesus/diabo/céu no título ou 6 s": bool(re.search(r"\bdeus\b|diabo|jesus|\bcéu\b|satan", tit)),
        "crença comum derrubada (imagina... esquece)": "imagina" in hook and "esquece" in hook,
        "último item anunciado no gancho": bool(re.search(r"\b(e )?a (quarta|quinta|última|sétima)|o quarto|guarda ess", hook)),
        "versículo falado até 12 s": bool(re.search(r"escrito|mateus|joão|isaías|hebreus|apocalipse|salmo|provérbios|tiago|pedro", ate(12))),
        "duração 4:00 a 4:20": 240 <= T <= 260,
        "'você/seu/te' por minuto >= 6": len(re.findall(r"\bvocê|\bseus?\b|\bsuas?\b|\bte\b|\bteus?\b|\btuas?\b", tudo)) / (T / 60) >= 6,
        "envio com destinatário no fim": bool(re.search(r"manda.{0,40}\b(pra|para)\b", fim)),
    }
    return d, T
def rho(x, y):
    def rk(v): o = sorted(v); return [o.index(a) + (o.count(a) - 1) / 2 for a in v]
    a, b = rk(x), rk(y); ma, mb = st.mean(a), st.mean(b); d = (sum((p - ma) ** 2 for p in a) * sum((q - mb) ** 2 for q in b)) ** .5
    return sum((p - ma) * (q - mb) for p, q in zip(a, b)) / d if d else 0
if len(sys.argv) > 1:
    for s in sys.argv[1:]:
        d, T = mede(s); print(f"\n{s}: {sum(d.values())}/8 · {int(T//60)}:{int(T%60):02d}"); [print("  ", "ok   " if v else "FALTA", k) for k, v in d.items()]
else:
    X = {s: mede(s) for s in V}
    for s in sorted(X, key=lambda s: -V[s]): print(f"{V[s]:7.1f} mil | {sum(X[s][0].values())}/8 | {X[s][1]:4.0f}s | falta: {', '.join(k for k, v in X[s][0].items() if not v)} | {s}")
    antes = [s for s in V if s[:2].isdigit() and int(s[:2]) <= 12]; dep = [s for s in V if s not in antes]
    for n, g in (("todos", list(V)), ("dentro da amostra (ep 4-12, de onde saíram as regras)", antes), ("FORA da amostra (postados depois)", dep)): print(n, len(g), f"correlação {rho([sum(X[s][0].values()) for s in g], [V[s] for s in g]):+.2f}")
    for k in next(iter(X.values()))[0]:
        com = [V[s] for s in V if X[s][0][k]]; sem = [V[s] for s in V if not X[s][0][k]]; print(f"{k:50s} mediana com {st.median(com) if com else 0:7.1f} ({len(com)})  sem {st.median(sem) if sem else 0:7.1f} ({len(sem)})")
