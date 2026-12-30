"""Trilha do curto 16 (fornalha): composição própria em MIDI, em frígio dominante (clima de Babilônia), tocada com o
soundfont FluidR3 GM. Não gasta crédito e não pede crédito. Segue as palavras do words.json.
Precisa de: apt-get install fluidsynth fluid-soundfont-gm.  Uso: python3 tools/musica_fornalha16.py"""
import json, struct, subprocess, tempfile, random
EP = "episodios/curto-16-fornalha/audio/"
W = json.load(open(EP + "words.json")); T0 = {b["id"]: b["start"] for b in W["blocks"]}; FIM = W["total"]
def w(b, t, n=1): return [x["start"] for x in W["words"] if x["block"] == b and x["text"].strip(".,:!?").lower() == t.lower()][n - 1]
random.seed(16); ev = []
def n(ch, p, t, d, v):
    if t >= FIM - .02 or d <= 0: return
    v = max(1, min(127, int(v + random.uniform(-4, 4)))); t = max(0, t); ev.extend([(t, 1, bytes([0x90 | ch, p, v])), (min(FIM, t + d), 0, bytes([0x80 | ch, p, 0]))])
def cc(ch, c, v, t=0): ev.append((max(0, t), 0, bytes([0xB0 | ch, c, max(0, min(127, int(v)))])))
# 0 cellos/baixos 1 cordas longas 2 coro 3 metais 4 trompas 5 taiko 6 harpa/dulcimer 7 oboé 8 pizzicato 9 bateria 10 tímpano 11 tremolo 12 celesta 13 trompete
PROG = {0: 43, 1: 48, 2: 52, 3: 61, 4: 60, 5: 116, 6: 15, 7: 68, 8: 45, 10: 47, 11: 44, 12: 8, 13: 56, 14: 42}
for c, p in PROG.items(): ev.append((0, 0, bytes([0xC0 | c, p]))); cc(c, 91, 78); cc(c, 7, 100)
cc(9, 91, 70)
D = 38  # ré grave; escala frígia dominante: ré mib fá# sol lá sib dó
E = [0, 1, 4, 5, 7, 8, 10]
def g(o, i): return D + 12 * (o + i // 7) + E[i % 7]
def acorde(ch, notas, t, d, v): [n(ch, p, t, d, v) for p in notas]
def cresc(ch, notas, t0, t1, v0, v1):
    """nota longa que cresce pelo volume de expressão"""
    acorde(ch, notas, t0, t1 - t0, 96)
    for k in range(13): cc(ch, 11, v0 + (v1 - v0) * (k / 12) ** 1.6, t0 + (t1 - t0) * k / 12)
    cc(ch, 11, 112, t1 + .01)
def golpe(t, f=1.0, grave=True):
    n(5, 36, t, 1.2, 122 * f); n(10, 38, t, 1.4, 112 * f); n(9, 35, t, .3, 118 * f)
    if grave: acorde(3, [26, 38, 45], t, .9, 104 * f); acorde(0, [26, 38], t, 1.0, 110 * f)
    if f > .9: n(9, 49, t, 1.5, 84)
def ostinato(t, fim, q, pad, ch=14, v=84, tambor=True, forte=0):
    """motor de cordas curtas; pad = graus da escala (None = pausa)"""
    i = 0
    while t < fim - .04:
        p = pad[i % len(pad)]; ac = 16 if i % 4 == 0 else 0
        if p is not None: n(ch, g(1, p), t, q * .62, v + ac); n(8, g(1, p), t, q * .5, v - 14 + ac)
        if forte and p is not None: n(0, g(0, p), t, q * .7, v - 6 + ac)
        if tambor:
            if i % 8 in (0, 3, 6): n(5, 40 if i % 8 else 36, t, .4, v + 6 + ac)
            if i % 4 == 2: n(9, 54, t, .1, v - 34)
        t += q; i += 1
def mel(ch, notas, t, q, v, fim=9e9, leg=1.02):
    for i, d in notas:
        if i is not None and t < fim - .05: n(ch, g(2, i) if ch != 13 else g(2, i), t, min(d * q * leg, fim - t), v)
        t += d * q
    return t
b = T0
# ---- gancho: queda no fogo, golpe, silêncio no "não" ----
fogo = w("G1", "fogo") - .18; nao = w("G2", "não"); g2 = b["G2"]; c1 = b["C1"]
golpe(0, .85); ostinato(.12, fogo, .125, [0, 0, 1, 0, 0, 1, 2, 1], v=92, forte=1); cresc(11, [50, 51, 57], 0, fogo, 60, 120); golpe(fogo, 1.15)
acorde(2, [50, 57, 62], fogo + .1, g2 - fogo, 90); ostinato(g2, nao - .06, .15, [0, None, 1, 0, None, 0, 1, 2], v=80); cresc(1, [50, 55, 58], g2, nao - .05, 50, 112)
golpe(nao, .8); acorde(2, [62, 66, 69], nao, .7, 84)
# rebobinar: escala voltando
for k in range(9): n(6, g(3, 8 - k), c1 - .7 + k * .07, .1, 84 - 4 * k)
# ---- cativos: marcha lenta e triste ----
c2 = b["C2"]; s1 = b["S1"]; dest = w("C1", "destruiu"); serv = w("C1", "pra")
acorde(0, [26, 38], c1, serv - c1, 88); acorde(1, [50, 57, 62], c1, serv - c1, 74); mel(7, [(4, 1), (5, .5), (4, .5), (3, 1), (2, 1), (1, 1), (0, 2)], c1 + .1, (serv - c1) / 7, 92, serv + .4)
for k in range(5): n(5, 36, c1 + k * (serv - c1) / 5, .5, 74)
cresc(11, [38, 45, 51], serv, dest, 60, 124); acorde(4, [38, 45], serv, dest - serv, 92); golpe(dest + .05, 1.1); acorde(2, [50, 53, 57], dest + .1, c2 - dest - .1, 76)
# nomes trocados: três carimbos, pizzicato entre eles
car = [w("C2", "Trocaram") + .24, w("C2", "até") + .1, w("C2", "nome") + .2]; e2 = w("C2", "E")
ostinato(c2, e2, .16, [0, None, 1, None, 2, None, 1, None], ch=8, v=78, tambor=False)
for k, t in enumerate(car): n(10, 38 + [0, 3, 5][k], t, .5, 92); acorde(3, [38 + [0, 3, 5][k], 50 + [0, 3, 5][k]], t, .2, 74)
# chefes na Babilônia: metais abertos
q = (s1 - e2) / 8; acorde(4, [50, 57, 62, 66], e2, q * 4, 88); acorde(4, [48, 55, 60, 64], e2 + q * 4, q * 2, 88); acorde(4, [50, 57, 62, 66], e2 + q * 6, q * 2, 94)
mel(13, [(0, 1), (0, .5), (2, .5), (4, 2), (3, .5), (2, .5), (3, 1), (4, 2)], e2, q, 88, s1)
for k in range(8): n(10, 38, e2 + k * q, .4, 84 if k % 2 == 0 else 66); n(9, 54, e2 + k * q + q / 2, .1, 56)
# ---- estátua: sobe, sobe, abre ----
s2 = b["S2"]; qu = w("S1", "quase"); cresc(1, [50, 57, 62, 66, 69], s1, qu, 46, 120); cresc(2, [62, 66, 69], s1 + .6, qu, 30, 118)
t, i = s1, 0; q = (qu - s1) / 16
while t < qu - .03: n(6, g(1, i), t, q * 2, 74 + i * 2); n(12, g(3, i % 7), t, q, 54); t += q; i += 1
golpe(qu + .05, .9); acorde(4, [50, 57, 62, 66], qu, s2 - qu, 104); acorde(13, [62, 66, 69], qu, s2 - qu, 84); acorde(1, [50, 57, 62, 66, 69], qu, s2 - qu, 98)
# ---- a música do rei: dança babilônica (a mesma volta no S4) ----
DAN = [(4, 1), (5, .5), (4, .5), (3, .5), (2, .5), (1, 1), (0, 1), (2, .5), (3, .5), (4, 1), (4, 1)]
def danca(t, fim, q):
    mel(7, DAN * 3, t, q, 108, fim); mel(6, DAN * 3, t, q, 100, fim, 1.4); mel(13, DAN * 3, t, q, 74, fim, .7); i = 0
    while t < fim - .04:
        n(5, 36 if i % 4 == 0 else 43, t, .3, 100 if i % 4 in (0, 3) else 72); n(9, 54, t, .1, 70); n(9, 54, t + q / 2, .1, 50); n(8, g(1, 0 if i % 4 < 2 else 4), t, q * .6, 92); n(0, 38 if i % 4 < 2 else 45, t, q * .7, 84); t += q; i += 1
aj = w("S2", "ajoelha"); quem = w("S2", "Quem"); fg = w("S2", "fogo"); s3 = b["S3"]
danca(s2, aj, .24); golpe(aj + .1, .8); acorde(2, [38, 45, 50], aj, quem - aj, 80)
ostinato(quem, fg - .05, .15, [0, 1, 0, None, 0, 1, 2, 1], v=88, forte=1); cresc(11, [38, 39, 45], quem, fg, 60, 122); golpe(fg + .05, 1.15)
# ---- só pra Deus: tudo para, piano de luz ----
s4 = b["S4"]; ds = w("S3", "Deus"); q = (s4 - s3) / 8
for k, p in enumerate((50, 57, 62, 65, 69, 65, 62, 57)): n(12, p + 12, s3 + k * q, q * 2.2, 70); n(6, p, s3 + k * q, q * 2, 46)
acorde(1, [50, 57, 62, 65], s3, s4 - s3, 64); acorde(2, [62, 65, 69], ds, s4 - ds, 74)
# ---- a música tocou, todo mundo caiu, menos três ----
caiu = w("S4", "caiu"); men = w("S4", "Menos"); co = w("S4", "E"); r1 = b["R1"]
danca(s4, w("S4", "todo"), .24)
for k in range(8): n(5, 48 - k, w("S4", "mundo") + k * (men - .1 - w("S4", "mundo")) / 8, .4, 70 + 6 * k); n(0, g(1, 7 - k), w("S4", "mundo") + k * (men - .1 - w("S4", "mundo")) / 8, .2, 84)
for k in range(3): n(10, 38, men + k * .22, .5, 88); n(7, g(2, [0, 2, 4][k]), men + k * .22, .9, 82)
acorde(1, [50, 54, 57], men, co - men, 60)
ostinato(co, r1 - .08, .12, [0, 1, 2, 1, 3, 2, 1, 2], ch=8, v=86); mel(7, [(0, .5), (1, .5), (0, .5), (1, .5)] * 4, co, .24, 70, r1 - .1)
# ---- mais uma chance / a mão ----
qm = w("R1", "quem"); mao = w("R1", "mão"); r2 = b["R2"]
acorde(0, [26, 38], r1, qm - r1, 90); acorde(4, [38, 45, 50], r1, qm - r1, 82); [n(10, 38, r1 + k * .6, .5, 78) for k in range(3)]
cresc(11, [38, 45, 50, 51], qm, mao, 60, 122); acorde(3, [26, 38], qm, mao - qm, 70); [n(5, 36, qm + k * .3, .3, 62 + 7 * k) for k in range(4)]; golpe(mao + .06, 1.0)
# ---- resposta: tema heroico nascendo baixinho ----
deus = w("R2", "Deus"); se = w("R2", "E", 2); ag = w("R2", "a"); na2 = w("R2", "não", 2); f1 = b["F1"]
acorde(1, [50, 57, 62], r2 + .15, deus - r2, 56); acorde(1, [50, 57, 62, 66], deus, se - deus, 84); mel(4, [(0, 1), (4, 1), (7, 2)], deus, .26, 92, se)
for k in range(4): n(10, 38, se + k * (ag - se) / 4, .3, 80 if k % 2 == 0 else 58)
acorde(11, [50, 51], se, ag - se, 70); cresc(1, [50, 55, 58, 62], ag, na2 + .06, 60, 110); golpe(na2 + .06, 1.1)
acorde(4, [50, 57, 62, 66], na2 + .06, f1 - na2 - .1, 108); acorde(2, [62, 66, 69, 74], na2 + .06, f1 - na2 - .1, 100); acorde(1, [50, 57, 62, 66, 69], na2 + .06, f1 - na2 - .1, 104); mel(13, [(7, 1), (6, .5), (7, .5), (9, 3)], na2 + .06, .24, 92, f1 - .05)
# ---- sete vezes: sete batidas subindo ----
sete = w("F1", "sete"); f2 = b["F2"]; mat = w("F2", "matou") - .1; k1 = b["K1"]
for k in range(7):
    t = f1 + (sete - f1) * (k / 7) ** .8; n(10, 38 + k, t, .4, 78 + 7 * k); acorde(3, [38 + k, 45 + k], t, .16, 64 + 8 * k); n(14, 50 + k, t, .2, 80 + 5 * k)
cresc(11, [50, 57, 63], f1, sete, 40, 124); golpe(sete, 1.2); ostinato(sete + .15, f2, .115, [0, 1, 2, 1, 0, 1, 3, 2], v=96, forte=1); acorde(3, [38, 45, 51], sete + .1, .9, 90)
ostinato(f2, mat, .14, [0, 0, 1, 0, 2, 1, 0, 1], v=92, forte=1); cresc(11, [38, 45, 51, 57], f2, mat, 60, 124); golpe(mat + .1, 1.2); acorde(2, [38, 50, 53, 57], mat + .15, k1 - mat - .4, 88)
# ---- a conta não fechou: suspense curioso ----
la = w("K1", "lá"); nf = w("K1", "não"); ct = b["CT"]
n(8, g(2, 0), k1 - .1, .2, 100); n(8, g(2, 4), k1 + .06, .2, 104); n(8, g(3, 0), k1 + .2, .3, 108)
ostinato(k1 + .4, nf - .05, .17, [0, None, 1, None, 2, None, 1, None], ch=8, v=80, tambor=False); acorde(11, [57, 58], la, nf - la, 66)
for k, p in enumerate((62, 63, 66)): n(8, p, nf + k * .13, .16, 96)
acorde(3, [44, 50, 53, 59], nf + .42, .5, 82); n(12, 83, nf + .42, 1, 90)
# ---- CTA: respiro leve em maior ----
v1 = b["V1"]; q = (v1 - ct) / 20; H = [[43, 59, 62, 67], [50, 57, 62, 66], [40, 59, 64, 67], [48, 60, 64, 67], [50, 57, 62, 66]]
for i, a in enumerate(H):
    t = ct + i * 4 * q; n(0, a[0], t, q * 1.6, 86); n(0, a[0], t + 2 * q, q * 1.2, 74); acorde(1, a[1:], t, 4 * q, 58)
    for k in range(4): [n(8, p, t + k * q + q / 2, q * .4, 70) for p in a[1:]]; n(9, 54, t + k * q + q / 2, .1, 54); n(9, 39 if k % 2 else 36, t + k * q, .1, 62)
t = ct
for p, d in ((74, 1), (71, 1), (74, .5), (76, .5), (79, 2), (78, 1), (76, .5), (74, .5), (69, 2), (71, 1), (74, 1), (76, 1.5), (74, .5), (72, 1), (76, 1), (79, 1), (81, 3)): n(12, p, t, d * q * 1.3, 96); n(6, p - 12, t, d * q, 64); t += d * q
# ---- jogou três, amarrados / a contagem ----
e = w("V1", "E"); N4 = [w("V1", "um"), w("V1", "dois"), w("V1", "três", 2), w("V1", "quatro")]; v2 = b["V2"]; p1 = b["P1"]
golpe(v1 + .05, .9); ostinato(v1 + .1, e - .1, .14, [0, 1, 2, 1, 3, 2, 1, 0], v=86, forte=1); mel(7, [(7, 1), (6, 1), (5, 1), (4, 1), (3, 1), (2, 1), (1, 1), (0, 1)], v1 + .1, (e - v1) / 8, 86, e)
acorde(11, [50, 51], e, N4[3] - e, 58)
for k, t in enumerate(N4[:3]): n(10, 38 + k, t, .6, 86 + 6 * k); n(12, [74, 75, 78][k], t, .9, 92); acorde(8, [50 + [0, 1, 4][k], 62 + [0, 1, 4][k]], t, .3, 90)
cresc(1, [50, 57, 62, 63], N4[2] + .2, N4[3], 30, 116); golpe(N4[3], 1.15, False)
acorde(2, [62, 66, 69, 74, 78], N4[3], v2 - N4[3], 108); acorde(1, [50, 57, 62, 66, 69], N4[3], v2 - N4[3], 100)
# soltos, andando: o tema cheio
q = (p1 - v2) / 8; mel(4, [(0, 1), (4, 1), (7, 2), (6, .5), (7, .5), (9, 3)], v2, q, 108, p1); mel(13, [(0, 1), (4, 1), (7, 2), (6, .5), (7, .5), (9, 3)], v2, q, 88, p1)
acorde(1, [38, 50, 57, 62, 66], v2, 4 * q, 104); acorde(1, [36, 48, 55, 60, 64], v2 + 4 * q, 2 * q, 100); acorde(1, [38, 50, 57, 62, 66], v2 + 6 * q, 2 * q, 104); acorde(2, [62, 66, 69], v2, 8 * q, 92)
for k in range(16): n(5, 36 if k % 4 == 0 else 43, v2 + k * q / 2, .3, 104 if k % 4 == 0 else 72)
# ---- perícia: groove esperto ----
p2 = b["P2"]; p3 = b["P3"]; q = .165; duz = w("P1", "duzentos"); che = w("P1", "chega")
def pericia(t, fim, sobe=0):
    i = 0; L = [0, None, 0, 4, None, 2, None, 0, 0, None, 1, 0, None, 5, 4, None]
    while t < fim - .04:
        p = L[i % 16]
        if p is not None: n(0, g(0, p) + sobe, t, q * .8, 92); n(8, g(1, p) + sobe, t, q * .6, 96)
        n(9, 42, t, .08, 62 if i % 2 == 0 else 40)
        if i % 8 == 0: n(9, 36, t, .1, 96)
        if i % 8 == 4: n(9, 37, t, .1, 86)
        if i % 4 == 3: n(12, g(3, [0, 2, 4, 2][(i // 4) % 4]) + sobe, t, .3, 62)
        t += q; i += 1
pericia(p1, p2 - .05); cresc(11, [62, 63], p1, duz, 40, 104); n(10, 38, duz, .6, 96); n(10, 38, che, .5, 90)
pericia(p2, p3 - .05, 5)
for t in (w("P2", "fio"), w("P2", "fumaça")): acorde(8, [67, 71, 74, 79], t + .02, .3, 96); n(12, 91, t + .05, .8, 92)
cd = w("P3", "corda"); e1 = b["E1"]
acorde(11, [50, 51, 57], p3, cd - p3, 72); [n(8, g(2, k % 3), p3 + k * .2, .15, 74) for k in range(int((cd - p3) / .2))]; golpe(cd, .85, False); acorde(1, [50, 57, 62, 66, 69], cd, e1 - cd, 94); acorde(2, [62, 66, 69, 74], cd, e1 - cd, 84)
# ---- os três saem; o quarto fica ----
qr = w("E1", "quarto") - .15; e2 = b["E2"]; ult = w("E2", "fogo") + .1
q = (qr - e1) / 6; mel(4, [(0, 1), (4, 1), (7, 2), (6, 1), (7, 1)], e1, q, 96, qr); acorde(1, [38, 50, 57, 62, 66], e1, qr - e1, 90); [n(5, 36, e1 + k * q, .4, 76) for k in range(6)]
acorde(1, [38, 50, 57], qr, e2 - qr, 70); cresc(2, [62, 65, 69], qr, e2, 40, 104)
for k in range(9): n(12, [74, 77, 81, 86][k % 4], qr + k * (e2 - qr) / 9, .9, 66)
cresc(11, [50, 51, 57], e2, ult, 40, 112); acorde(2, [62, 66, 69, 74], e2, ult - e2, 88); [n(10, 38, e2 + k * (ult - e2) / 6, .4, 60 + 7 * k) for k in range(6)]
# porta fecha seca e o motor do começo volta para emendar com o quadro 0
golpe(w("E2", "fogo") + .5, 1.1); ostinato(w("E2", "fogo") + .66, FIM, .125, [0, 0, 1, 0, 0, 1, 2, 1], v=90, forte=1)
# escreve o MIDI (1000 ticks/s) e toca
ev.sort(key=lambda e: (e[0], e[1])); trk = b"\x00\xff\x51\x03" + (500000).to_bytes(3, "big"); ant = 0
def vl(x):
    o = [x & 127]; x >>= 7
    while x: o.append((x & 127) | 128); x >>= 7
    return bytes(o[::-1])
for t, _, m in ev: k = max(ant, round(t * 1000)); trk += vl(k - ant) + m; ant = k
trk += b"\x00\xff\x2f\x00"; tmp = tempfile.mkdtemp()
open(tmp + "/m.mid", "wb").write(b"MThd" + struct.pack(">IHHH", 6, 0, 1, 500) + b"MTrk" + struct.pack(">I", len(trk)) + trk)
subprocess.run(["fluidsynth", "-ni", "-q", "-g", "0.45", "-r", "48000", "-F", tmp + "/m.wav", "/usr/share/sounds/sf2/FluidR3_GM.sf2", tmp + "/m.mid"], check=True, stdout=subprocess.DEVNULL)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", tmp + "/m.wav", "-t", str(FIM), "-b:a", "192k", EP + "musica.mp3"], check=True); print("musica.mp3", round(FIM, 2), len(ev), "eventos")
