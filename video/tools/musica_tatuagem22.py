"""Trilha do curto 22: composição própria em MIDI (rock de garagem, detetive de pizzicato, valsa de barbearia, coro), tocada com o soundfont FluidR3 GM. Não gasta crédito.
A música faz parte da cena: morre quando o pastor aparece, na régua de Paulo e no segredo do fim.
Precisa de: apt-get install fluidsynth fluid-soundfont-gm.  Uso: python3 tools/musica_tatuagem22.py"""
import json, struct, subprocess, tempfile
EP = "episodios/curto-22-tatuagem/audio/"
W = json.load(open(EP + "words.json")); T = {b["id"]: b["start"] for b in W["blocks"]}; FIM = W["total"]
def w(b, t, n=1): return [x["start"] for x in W["words"] if x["block"] == b and x["text"].strip(".,:!?").lower() == t.lower()][n - 1]
ev = []
def n(ch, p, t, d, v): ev.extend([(t, 1, bytes([0x90 | ch, p, min(127, int(v))])), (t + d, 0, bytes([0x80 | ch, p, 0]))])
# sanfona, pizzicato, cordas, harpa, piano, glock, tuba, oboé, metais, [9 bateria], guitarra (vira órgão no fim), baixo, violão, tímpano, clarinete, coro
PROG = {0: 21, 1: 45, 2: 48, 3: 46, 4: 0, 5: 9, 6: 58, 7: 68, 8: 61, 10: 29, 11: 33, 12: 24, 13: 47, 14: 71, 15: 52}
for c, p in PROG.items(): ev += [(0, 0, bytes([0xC0 | c, p])), (0, 0, bytes([0xB0 | c, 91, 62])), (0, 0, bytes([0xB0 | c, 7, 100]))]
AM, E7, DM, G, C, F = [45, 60, 64, 69], [40, 62, 64, 68], [38, 62, 65, 69], [43, 62, 65, 71], [48, 64, 67, 72], [41, 60, 65, 69]
def mel(t, q, notas, chs, fim=9e9, leg=.95):
    for p, d in notas:
        if p and t < fim - .05:
            for c, tr, v in chs: n(c, p + tr, t, min(d * q * leg, fim - t), v)
        t += d * q
    return t
def oompah(t, q, ac, por, fim, v=70, baixo=1, pand=0, bumbo=False):
    i = 0
    while t < fim - .06:
        a = ac[(i // por) % len(ac)]
        if i % 2 == 0: n(baixo, a[0], t, q * .7, v + 6)
        else: [n(1, p, t, q * .5, v - 10) for p in a[1:]]
        if pand: n(9, 54, t + q / 2, .1, pand)
        if bumbo: n(9, 36 if i % 2 == 0 else 38, t, .1, 74)
        t += q; i += 1
def cama(t, fim, ac, v, ch=2):
    d = (fim - t) / len(ac)
    for i, a in enumerate(ac): [n(ch, p, t + i * d, d * 1.02, v) for p in a]
def rulo(t, fim, p, v0, v1, ch=13, passo=.06):
    k = 0; tot = max(1, int((fim - t) / passo))
    while t < fim - .02: n(ch, p, t, .09, v0 + (v1 - v0) * k / tot); t += passo; k += 1
def golpe(t, ac, v=100, d=.45): [n(2, p, t, d, v) for p in ac]; n(13, 45, t, .8, v); n(6, ac[0] - (12 if ac[0] > 45 else 0), t, d, v)
G_, D7, EM, C_ = [43, 59, 62, 67], [38, 57, 60, 66], [40, 55, 59, 64], [36, 55, 60, 64]
Gm, Bb, A7, D, Am = [43, 58, 62, 67], [46, 58, 62, 65], [45, 57, 61, 64], [38, 57, 62, 66], [45, 57, 60, 64]
CEU = (60, 64, 67, 72, 76, 79, 84, 88)
def gliss(t, ps, d=.05, v=88, ch=3, dur=1.0): [n(ch, p, t + k * d, dur, v) for k, p in enumerate(ps)]
# ------- rock de garagem próprio, em mi (176 bpm): o som do estúdio de tatuagem
Q = .341
RIFF = [(52, .5), (52, .5), (55, .5), (57, .5), (58, .5), (57, .5), (55, .5), (52, .5), (50, .5), (52, .5), (55, .5), (52, 1), (47, .5), (50, .5), (51, .5)]
def rock(t0, fim, v=1.0, q=Q, sol=True):
    i = 0
    while t0 + i * q / 2 < fim - .04:
        t = t0 + i * q / 2; r = i % 8; ac = [40, 47, 52] if (i // 8) % 4 != 2 else [45, 52, 57]
        if r in (0, 3, 4): n(9, 36, t, .1, 110 * v)
        if r in (2, 6): n(9, 38, t, .1, 104 * v); [n(10, p, t, q * .34, 78 * v) for p in ac]
        n(9, 42 if r % 2 else 46 if r == 4 else 42, t, .06, 58 * v); n(11, ac[0] - 12 + (0 if r % 2 == 0 else 12), t, q * .42, 96 * v)
        i += 1
    if sol:
        t, k = t0, 0
        while t < fim - .05: p, d = RIFF[k % len(RIFF)]; e = min(d * q * .9, fim - t); n(10, p, t, e, 104 * v); n(10, p + 12, t, e, 58 * v); t += d * q; k += 1
# 1. gancho: rock no talo; o pastor brota e a música morre
pe, g2 = w("G1", "pecado"), T["G2"] - .1; pal = pe - .08
rock(0, pal); golpe(pe + .08, [38, 50, 56, 59], 84, .3); [n(14, p, pe + .3 + i * .1, .09, 74) for i, p in enumerate((57, 56, 55))]
mar, bib, e, mao, de, a1 = w("G2", "marcas"), w("G2", "Bíblia"), w("G2", "E") - .08, w("G2", "mão"), w("G2", "Deus"), T["A1"] - .1
for t, ac in ((g2 + .02, [40, 55, 59, 64]), (mar, [41, 57, 60, 65]), (bib, [43, 59, 62, 67])): golpe(t, ac, 82, .26)
oompah(bib + .28, .24, [G_, D7], 2, e, 70, 11, 46); q = (de - e) / 5
mel(e, q, [(52, .5), (0, .5), (55, .5), (0, .5), (58, .5), (59, .5), (0, .5), (60, .5)], [(1, 0, 96), (14, 0, 80)], de); rulo(mao, de, 38, 44, 100); gliss(de, CEU, .045, 86); [n(15, p, de, a1 - de, 78) for p in (60, 64, 67, 72)]
# 2. o versículo: pizzicato de detetive; a linha de cima: valsa de barbearia
a2, ta, a3, ee, nm, b1 = T["A2"] - .08, w("A2", "Tá") - .04, T["A3"] - .08, w("A3", "E") - .08, w("A3", "não", 2), T["B1"] - .1
DET = [(57, .5), (60, .5), (64, 1), (63, .5), (64, .5), (60, 1), (57, .5), (56, .5), (57, 1), (0, 1), (52, .5), (56, .5), (59, 1), (62, .5), (60, .5), (59, 1), (57, 1), (0, 1)]
def detetive(t0, fim, q, v=1.0):
    mel(t0, q, DET, [(1, 0, 92 * v), (14, 0, 62 * v)], fim); oompah(t0, q, [Am, E7], 4, fim, 60 * v, 11); i = 0
    while t0 + i * q < fim - .05: n(9, 37, t0 + i * q + q / 2, .06, 50 * v); i += 1
detetive(a1, ta, .3); golpe(ta, [40, 52, 56, 59, 62], 78, .5); [n(2, p, ta + .3, a3 - ta - .3, 50) for p in (40, 56, 59, 62)]; [n(1, p, w("A2", "mesmo") + .3 + i * .14, .1, 80) for i, p in enumerate((59, 56, 52))]
detetive(a3, w("A3", "não") - .06, .28, .9); gliss(w("A3", "não") - .06, (60, 64, 67, 71, 74), .05, 78)
def valsa(t0, fim, ac, q, v=66):
    i = 0
    while t0 + i * q < fim - .06:
        a = ac[(i // 3) % len(ac)]; t = t0 + i * q
        if i % 3 == 0: n(12, a[0] + (12 if a[0] < 40 else 0), t, q * 2, v + 18)
        else: [n(12, p, t + k * .012, q * .8, v) for k, p in enumerate(a[1:])]
        i += 1
va = w("A3", "não") + .16; valsa(va, ee, [C, G_], (ee - va) / 9, 58); mel(va, (ee - va) / 9, [(76, 1), (79, 1), (76, 1), (74, 1), (77, 1), (74, 1), (72, 2), (71, 1)], [(14, 0, 84), (5, 0, 44)], ee)
valsa(ee, nm - .04, [C, F], .23, 70); mel(ee, .23, [(72, 1), (76, 1), (79, 1), (81, 1), (79, 1), (76, 1), (72, 1)], [(14, 0, 96), (0, 0, 60)], nm - .04)
[n(14, p, nm + .08 + i * .17, .15, 88) for i, p in enumerate((60, 59, 58, 57))]; n(6, 45, nm + .76, .6, 80)
# 3. Caim: tambor e coro grave; a marca é harpa; os porretes batem e quicam
b2, dd, mr, td, cs, b3 = T["B2"] - .08, w("B2", "Deus") - .08, w("B2", "marca"), w("B2", "Todo") - .08, w("B2", "castigo"), T["B3"] - .08
[n(15, p, b1, dd - b1, 66) for p in (45, 52, 57)]; [n(2, p, b1, dd - b1, 58) for p in (45, 57, 60)]; [n(13, 45, b1 + i * .62, .5, 96 if i % 2 == 0 else 70) for i in range(int((dd - b1) / .62) + 1)]; [n(9, 41, b1 + i * .62, .1, 86) for i in range(int((dd - b1) / .62) + 1)]
mel(b1 + .3, .42, [(69, 1), (72, 1), (71, .5), (69, .5), (68, 1), (69, 2), (76, 1), (74, .5), (72, .5), (71, 2)], [(7, 0, 84), (2, 0, 46)], dd)
[n(2, p, dd, mr - dd, 70) for p in (57, 60, 64, 69)]; rulo(dd, mr, 45, 40, 96); gliss(mr, CEU, .045, 92); [n(15, p, mr, td - mr, 80) for p in (53, 60, 65, 69)]; [n(2, p, mr, td - mr, 66) for p in (53, 65, 69)]
mel(td, .26, [(57, 1), (56, 1), (55, 1), (54, 1)], [(1, 0, 90), (14, 0, 76)], cs); golpe(cs, [38, 50, 53, 56, 59], 100, .5)
pr, enc, q1 = w("B3", "proteção") + .12, w("B3", "encostar") + .1, T["Q1"] - .08
rulo(b3, pr, 43, 60, 104); golpe(pr, [43, 55, 59, 62, 67], 106, .4); n(9, 49, pr, .9, 76); [n(1, p, pr + .12 + i * .07, .06, 92) for i, p in enumerate((79, 74, 71, 67, 62))]
oompah(pr + .42, .2, [G_, D7], 2, enc - .06, 68, 11, 48); golpe(enc, [48, 60, 64, 67, 72], 108, .5); n(9, 49, enc, 1.0, 82); gliss(enc + .1, CEU, .04, 86); [n(8, p, enc + .02, .5, 92) for p in (60, 64, 67)]
# 4. o convite: leve e animado, uma nota nova a cada tela
c1 = T["C1"] - .08; q = (c1 - q1) / 20; prog = [F, C, DM, Bb, C]
for i in range(20):
    a = prog[(i // 4) % 5]; t = q1 + i * q
    if i % 2 == 0: n(1, a[0], t, q * .8, 84); n(11, a[0] - (12 if a[0] > 40 else 0), t, q * .8, 82); n(9, 36, t, .1, 60)
    for k, p in enumerate(a[1:]): n(12, p, t + q / 2 + k * .012, q * .45, 64)
    n(9, 54, t + q / 2, .1, 46)
    if i % 2: n(9, 39, t, .1, 46)
mel(q1, q, [(81, .5), (79, .5), (77, 1), (72, .5), (74, .5), (77, 1), (76, .5), (77, .5), (79, 1), (76, 1), (72, 1), (77, .5), (79, .5), (81, 1), (82, .5), (81, .5), (77, 1), (74, .5), (77, .5), (82, 1), (81, 1), (79, 1), (76, 1), (79, .5), (81, .5), (84, 2)], [(5, 0, 72), (4, 0, 86)], c1 - .05)
# 5. a terceira: suspense e luz; o João romântico, o fim, o dragão
dg, c2, ac, nm2, ej, dr, c3 = w("C1", "Deus"), T["C2"] - .08, w("C2", "Acaba") - .08, w("C2", "namoro"), w("C2", "E") - .06, w("C2", "dragão") - .04, T["C3"] - .08; q = (dg - c1) / 6
mel(c1, q, [(52, .5), (0, .5), (55, .5), (0, .5), (59, .5), (58, .5), (59, .5), (0, .5), (62, 1), (64, .5)], [(1, 0, 98), (14, 0, 82)], dg); rulo(dg - .8, dg, 40, 40, 100); gliss(dg, CEU, .04, 84); [n(15, p, dg, c2 - dg, 74) for p in (60, 64, 67)]
q = (ac - c2) / 9; valsa(c2, ac, [C, F, G_], q, 64); mel(c2, q, [(76, 2), (79, 1), (81, 1.5), (79, .5), (77, 1), (76, 1), (74, 1), (79, 1)], [(2, 0, 86), (14, 0, 60)], ac, 1.02)
[n(2, p, ac, ej - ac, 62) for p in (57, 60, 64)]; mel(ac, .2, [(76, 1), (75, 1), (74, 1), (73, 1), (72, 2)], [(2, 0, 88), (7, 0, 70)], ej); golpe(nm2, [45, 57, 60, 63], 78, .4)
rulo(ej, dr, 40, 44, 112); mel(ej, (dr - ej) / 4, [(52, 1), (53, 1), (54, 1), (55, 1)], [(10, 0, 86), (1, 0, 70)], dr); rock(dr, c3, .95, .3); n(9, 49, dr, .9, 90)
# 6. Deus fala: coro e harpa; grava letra a letra; o dragão tenta e foge
v1, vo, pl, c4, e4, fo, d1 = T["V1"] - .08, w("V1", "você") - .05, w("V1", "palma") + .25, T["C4"] - .06, w("C4", "E") - .08, w("C4", "cobriu") + .04, T["D1"] - .08
[n(2, p, c3, v1 - c3, 56) for p in (48, 60, 67)]; rulo(c3 + .4, v1, 43, 30, 84); gliss(v1, CEU, .05, 90); [n(15, p, v1, c4 - v1, 92) for p in (48, 60, 64, 67, 72)]; [n(2, p, v1, c4 - v1, 62) for p in (48, 55, 64, 72)]
[n(5, p, vo + i * (pl - vo) / 4, .5, 84) for i, p in enumerate((72, 76, 79, 84))]; golpe(pl, [48, 60, 64, 67], 78, .6)
[n(8, p, c4, .5, 84) for p in (60, 64, 67)]; [n(15, p, c4, d1 - c4, 74) for p in (53, 60, 65, 69)]; rock(e4, fo, .8, .3, False); mel(e4, .1, [(52, 1), (53, 1), (54, 1), (55, 1), (56, 1), (57, 1)], [(10, 0, 92)], fo)
golpe(fo, [48, 55, 60, 64, 72], 110, .6); n(9, 49, fo, 1.0, 88); gliss(fo + .06, CEU, .035, 90); [n(8, p, fo, .6, 98) for p in (60, 64, 67, 72)]
# 7. a resposta
d2, na, d3, fc, nf, d4, nj, f1 = T["D2"] - .08, w("D2", "Não") - .08, T["D3"] - .08, w("D3", "ficou") - .06, w("D3", "não") - .02, T["D4"] - .08, w("D4", "não") - .02, T["F1"] - .08
mel(d1, .22, [(57, 1), (0, 1), (60, 1), (0, 1), (63, 2)], [(1, 0, 92), (14, 0, 76)], d2); [n(2, p, d1, d2 - d1, 46) for p in (45, 57, 63)]
[n(2, p, d2, na - d2, 58) for p in (38, 50, 57, 62)]; [n(13, 38, d2 + i * .5, .4, 78) for i in range(int((na - d2) / .5) + 1)]; mel(d2 + .1, .3, [(74, 1), (75, 1), (74, .5), (72, .5), (70, 1), (69, 2), (70, 1), (69, .5), (67, .5), (66, 2)], [(7, 0, 90), (2, 0, 50)], na)
def folha(t0, fim, q=.25):
    i = 0
    while t0 + i * q < fim - .05:
        a = [C, F, G_, C][(i // 4) % 4]; t = t0 + i * q
        if i % 2 == 0: n(1, a[0], t, q * .7, 82)
        else: [n(12, p + 12, t, q * .5, 70) for p in a[1:]]; n(9, 39, t, .08, 44)
        i += 1
    mel(t0, q, [(79, 1), (76, .5), (79, .5), (81, 1), (79, 1), (77, .5), (76, .5), (74, 1), (72, 1.5), (76, .5), (79, 1)], [(5, 0, 80), (14, 12, 60)], fim)
folha(na, d3); gliss(na, (72, 76, 79, 84), .05, 80)
i = 0
while d3 + i * .25 < fc - .04: t = d3 + i * .25; n(9, 38, t, .08, 72 if i % 4 else 92); n(11, 43 if i % 2 == 0 else 38, t, .2, 84); i += 1
mel(d3, .25, [(67, .5), (67, .5), (71, 1), (74, 1), (79, 2)], [(8, 0, 88), (14, 0, 60)], fc); mel(fc, .2, [(59, 1), (60, 1), (61, 1), (62, 1), (63, 1)], [(1, 0, 90), (14, 0, 70)], nf - .05); rulo(fc, nf - .05, 43, 34, 92)
golpe(nf, [43, 55, 58, 62, 67], 112, .45); n(9, 49, nf, .5, 74); [n(8, p, w("D3", "faz") + .02, .3, 88) for p in (55, 62, 67)]
rock(d4, nj - .05, .85, .3); golpe(nj, [40, 52, 56, 59, 62], 114, .4); [n(14, p, nj + .3 + i * .1, .09, 70) for i, p in enumerate((57, 56, 55))]
# 8. o envio: rock contente; o segredo do pastor para tudo; e emenda no começo
dd2 = w("F1", "dragão"); sg = dd2 + .62; tp = sg + .62; lp = FIM - .2
rock(f1, sg, .8, Q, False); mel(f1, Q, [(64, .5), (67, .5), (71, 1), (69, .5), (67, .5), (64, 1), (62, .5), (64, .5), (67, 1), (71, .5), (74, .5), (76, 1)], [(10, 0, 88), (5, 12, 60)], sg); [n(8, p, dd2, .4, 90) for p in (59, 64, 68)]
golpe(sg + .02, [38, 50, 56, 59], 92, .35); [n(14, p, sg + .22 + i * .13, .12, 88) for i, p in enumerate((69, 68, 67))]; golpe(tp, [43, 55], 70, .2); [n(1, p, tp + .16 + i * .16, .1, 92) for i, p in enumerate((60, 60, 64, 60))]
rock(lp, FIM - .01, 1.0)
# escreve o MIDI (1000 ticks/s) e toca
ev.sort(key=lambda e: (e[0], e[1])); trk = b"\x00\xff\x51\x03" + (500000).to_bytes(3, "big"); ant = 0
def vl(x):
    o = [x & 127]; x >>= 7
    while x: o.append((x & 127) | 128); x >>= 7
    return bytes(o[::-1])
for t, _, m in ev: k = max(ant, round(t * 1000)); trk += vl(k - ant) + m; ant = k
trk += b"\x00\xff\x2f\x00"; tmp = tempfile.mkdtemp()
open(tmp + "/m.mid", "wb").write(b"MThd" + struct.pack(">IHHH", 6, 0, 1, 500) + b"MTrk" + struct.pack(">I", len(trk)) + trk)
subprocess.run(["fluidsynth", "-ni", "-q", "-g", "0.6", "-r", "48000", "-F", tmp + "/m.wav", "/usr/share/sounds/sf2/FluidR3_GM.sf2", tmp + "/m.mid"], check=True, stdout=subprocess.DEVNULL)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", tmp + "/m.wav", "-t", str(FIM), "-b:a", "192k", EP + "musica.mp3"], check=True); print("musica.mp3", round(FIM, 2))
