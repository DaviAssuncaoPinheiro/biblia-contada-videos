"""Batidas/camas do ep. 19 (som.json["mix"]) a partir das listas de eventos dos animadores.
uso: python3 tools/sfx19.py  (reescreve só mix.camas/mix.batidas)"""
import json
from pathlib import Path

P = Path("episodios/19-pecado-que-deus-nao-perdoa/som.json")
S = json.loads(P.read_text())
B = []

def b(t, sfx, pico, alinha=True, duck=None):
    e = {"sfx": sfx, "t": round(t, 3), "pico": pico, "alinha": alinha}
    if duck is not None:
        e["duck"] = duck
    B.append(e)

def coracao(t0, t1, bpm0, bpm1=None, pico=-27):
    bpm1 = bpm1 or bpm0; t = t0
    while t < t1:
        k = (t - t0) / max(0.01, t1 - t0); bpm = bpm0 + (bpm1 - bpm0) * k
        b(t, "coracao1", pico, False, -6); t += 60 / bpm

# ---------------- PARTE 1: gancho (0 → 14,45) ----------------
P1 = json.loads(Path("/tmp/claude-0/s/404032050301/scratchpad/e19/sfx_p1.json").read_text()) if Path("/tmp/claude-0/s/404032050301/scratchpad/e19/sfx_p1.json").exists() else []
for e in P1:
    if e[1] == "coracao":
        coracao(e[0], e[2], e[3], e[4] if len(e) > 4 else None)
    else:
        b(e[0], e[1], e[2], True, e[3] if len(e) > 3 else -8)

# ---------------- PARTE 2: item 1 (14,45 → 35,27) ----------------
b(14.45, "pagina", -23)
b(15.32, "luz", -27, duck=-10)
for t in [15.58, 15.77, 15.94, 16.09, 16.20, 16.31, 16.39]:
    b(t, "carimbo", -25, duck=-10)
b(16.49, "carimbo_forte", -17, duck=-8)
b(16.52, "tilintar", -27, duck=-10)
for i in range(8):
    b(18.30 + i * 0.1, "carimbo", -26, duck=-12)
b(19.07, "whoosh", -27, duck=-12)
b(20.02, "carimbo_forte", -18, duck=-8)
b(20.40, "paginas_voando", -28, duck=-12)
b(21.52, "tape_stop", -22, duck=-6)
for t in [21.88, 22.38, 22.81, 23.09]:
    b(t, "tum", -27, duck=-10)
b(23.52, "choque_espadas", -19, duck=-6)
b(24.02, "choque_espadas", -17, duck=-6)
b(24.05, "rasgo", -26, duck=-10)
b(24.74, "pagina", -24)
for t in [25.26, 25.56, 25.86]:
    b(t, "pop", -26, duck=-10)
b(25.96, "galinha", -26, duck=-10)
b(26.54, "carimbo", -21, duck=-8)
b(27.56, "whoosh", -27)
b(27.91, "slam", -25, duck=-10)
b(28.36, "corrente", -24, duck=-10)
b(28.94, "clarao", -25, duck=-10)
b(29.42, "carimbo", -20, duck=-8)
b(30.37, "whoosh", -27)
b(30.52, "tilintar", -28, duck=-12)
b(31.24, "slam", -24, duck=-10)
b(31.82, "slam", -23, duck=-10)
b(32.84, "carimbo_forte", -16, duck=-6)
b(32.88, "tilintar", -26, duck=-10)
b(33.34, "whoosh_rev", -27)
b(34.06, "sub_drop", -22)
coracao(34.10, 35.30, 72, pico=-28)
b(34.54, "baque", -22, duck=-8)

# ---------------- PARTE 3: pausa EU QUERO (35,27 → 44,05) ----------------
b(35.37, "tape_stop", -21)
b(35.57, "baque", -21, duck=-10)
b(35.69, "carimbo", -21, duck=-10)
b(36.20, "pagina", -24, duck=-10)
b(36.46, "pop", -25, duck=-10)
for t in [36.68, 37.67, 38.19, 38.86, 39.96, 41.14, 42.11]:
    b(t, "whoosh", -30, duck=-14)
for t in [39.02, 40.10, 40.34]:
    b(t, "risco", -25, duck=-12)
b(40.44, "whoosh", -27, duck=-12)
b(40.84, "baque", -23, duck=-10)
b(41.20, "carimbo_forte", -18, duck=-8)
b(42.16, "coral_brilho", -27, duck=-12)
b(43.22, "tape_play", -21, duck=-8)
b(43.24, "baque", -24, duck=-10)
b(43.47, "whoosh", -26)

# ---------------- PARTE 4: o que é (44,05 → 66,18) ----------------
b(44.05, "pagina", -23)
b(44.30, "passos_leves", -30, duck=-14)
b(45.54, "pop", -27, duck=-12)
b(46.80, "riser", -30, duck=-14)
b(47.45, "clarao", -21, duck=-8)
b(47.47, "whoosh", -28, duck=-12)
b(48.12, "olhos_abrem", -26, duck=-10)
b(48.14, "carimbo", -24, duck=-12)
b(48.68, "rasgo", -25, duck=-10)
b(48.72, "pop", -25, duck=-10)
b(49.17, "baque", -25, duck=-12)
b(49.60, "multidao", -30, duck=-14)
for i, t in enumerate([50.27, 50.32, 50.37, 50.42, 50.46, 50.50]):
    b(t, "pop", -28, duck=-14)
b(51.23, "chicote", -24, duck=-10)
b(51.60, "vapor", -27, duck=-12)
b(52.82, "whoosh", -28, duck=-12)
b(53.07, "pop", -27, duck=-12)
b(53.66, "sombra_sting", -22, duck=-8)
b(53.68, "carimbo", -24, duck=-12)
b(54.98, "luz", -27, duck=-12)
b(55.30, "boing", -28, duck=-12)
b(57.37, "whoosh", -27, duck=-12)
b(57.86, "slam_grande", -17, duck=-6)
b(57.90, "carimbo", -24, duck=-12)
b(58.97, "whoosh", -28, duck=-12)
b(59.27, "carimbo_forte", -19, duck=-8)
b(60.38, "zoom", -27, duck=-12)
b(60.48, "ding", -26, duck=-12)
b(61.80, "tambor_hit", -24, duck=-10)
b(62.28, "tambor_hit", -22, duck=-10)
b(62.93, "tambor_hit", -19, duck=-8)
for t, p in [(63.40, -27), (63.95, -27), (64.53, -25), (65.00, -29)]:
    b(t, "coracao1", p, False, -6)
b(65.13, "pedra", -19, duck=-6)
b(65.38, "baque", -22, duck=-8)

# ---------------- PARTE 5: o que não é + fecho (66,18 → 91,0) ----------------
b(66.19, "pagina", -23)
for t in [67.10, 67.23, 67.42]:
    b(t, "pop", -27, duck=-12)
b(67.69, "carimbo", -25, duck=-12)
b(69.06, "blop", -27, duck=-12)
b(69.66, "whoosh", -28, duck=-12)
b(70.10, "carimbo_forte", -19, duck=-8)
b(71.25, "pisada", -25, duck=-10)
b(71.76, "vapor_raiva", -28, duck=-12)
b(72.10, "carimbo_forte", -19, duck=-8)
for t in [72.92, 73.17, 73.39, 73.69, 74.02, 74.28, 74.48, 74.69]:
    b(t, "caneta", -29, duck=-14)
b(75.07, "carimbo_forte", -19, duck=-8)
for t in [75.6, 77.6]:
    b(t, "ronco", -27, False, -10)
b(76.85, "whoosh", -28, duck=-12)
coracao(76.90, 78.50, 136, pico=-28)
b(77.56, "ding", -29, duck=-14)
b(78.65, "respiracao", -28, False, -12)
b(79.50, "ronco", -20, False)
coracao(80.25, 82.20, 120, 150)
b(82.83, "pedra", -25, duck=-10)
coracao(82.45, 83.90, 128)
b(83.17, "tum", -22, duck=-8)
b(83.93, "asas", -27, duck=-12)
b(85.30, "coral_brilho", -28, duck=-12)
coracao(85.44, 86.30, 140, 72)
b(86.04, "riser", -27, duck=-12)
b(86.44, "whoosh", -26, duck=-10)
b(87.01, "carimbo_forte", -15, duck=-5)
b(87.03, "sino", -22, duck=-8)
b(87.14, "sinos_alegria", -25, duck=-10)
b(87.32, "escorrega", -26, duck=-12)
b(87.66, "pedra", -19, duck=-8)
b(87.70, "poeira", -27, duck=-12)
b(88.40, "pano", -28, duck=-12)
b(88.62, "pop", -26, duck=-12)
b(89.02, "whoosh", -24, duck=-10)
b(90.32, "coral_brilho", -24, duck=-10)

CAMAS = [
    {"sfx": "fogueira", "de": 24.74, "ate": 27.5, "pico": -34},
    {"sfx": "vento_noite", "de": 75.5, "ate": 80.1, "pico": -37},
    {"sfx": "vento_noite", "de": 89.48, "ate": 91.0, "pico": -36},
]
S["mix"]["batidas"] = sorted(B, key=lambda e: e["t"])
S["mix"]["camas"] = CAMAS + json.loads(Path("/tmp/claude-0/s/404032050301/scratchpad/e19/camas_p1.json").read_text()) if Path("/tmp/claude-0/s/404032050301/scratchpad/e19/camas_p1.json").exists() else CAMAS
P.write_text(json.dumps(S, ensure_ascii=False, indent=1))
print(len(B), "batidas", len(S["mix"]["camas"]), "camas")
