"""Trilha do curto 23: composição própria em MIDI (espionagem de pizzicato, caravana no deserto, marcha torta, coro, violão leve), tocada com o soundfont FluidR3 GM. Não gasta crédito.
A música faz parte da cena: para quando a mão fecha a folha, quando José cai e quando a porta bate.
Precisa de: apt-get install fluidsynth fluid-soundfont-gm.  Uso: python3 tools/musica_2027_23.py"""
import json, struct, subprocess, tempfile
EP = "episodios/curto-23-2027/audio/"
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
def valsa(t0, fim, ac, q, v=66):
    i = 0
    while t0 + i * q < fim - .06:
        a = ac[(i // 3) % len(ac)]; t = t0 + i * q
        if i % 3 == 0: n(12, a[0] + (12 if a[0] < 40 else 0), t, q * 2, v + 18)
        else: [n(12, p, t + k * .012, q * .8, v) for k, p in enumerate(a[1:])]
        i += 1

# espionagem: pizzicato, baixo e estalo
ESP = [(52, .5), (0, .5), (55, .5), (56, .5), (59, 1), (58, .5), (59, .5), (62, 1), (59, .5), (56, .5), (55, 1), (52, .5), (51, .5), (52, 1), (0, .5)]
def espiao(t0, fim, q=.27, v=1.0):
    mel(t0, q, ESP * 3, [(1, 0, 98 * v), (14, 0, 66 * v)], fim); i = 0
    while t0 + i * q < fim - .05:
        t = t0 + i * q; n(11, [40, 47, 43, 46][i % 4], t, q * .7, 90 * v); n(9, 42, t + q / 2, .05, 46 * v)
        if i % 2: n(9, 39, t, .08, 50 * v)
        i += 1
# caravana: tambor de mão, baixo e oboé no modo do deserto
CAR = [(69, 1), (70, .5), (69, .5), (73, 1), (74, .5), (73, .5), (70, .5), (69, .5), (67, 1), (69, 1.5), (0, .5), (74, .5), (76, .5), (77, 1), (76, .5), (74, .5), (73, 1), (70, .5), (69, 1.5)]
def caravana(t0, fim, q=.3, v=1.0, tr=0):
    mel(t0, q, CAR * 2, [(7, tr, 92 * v), (12, tr - 12, 60 * v)], fim); i = 0
    while t0 + i * q / 2 < fim - .05:
        t = t0 + i * q / 2; r = i % 8
        if r in (0, 3, 6): n(9, 64 if r else 41, t, .1, 92 * v)
        if r in (2, 5, 7): n(9, 62, t, .08, 62 * v)
        if r % 2 == 1: n(9, 54, t, .05, 38 * v)
        if r in (0, 4): n(11, 38 + (0 if r == 0 else 7), t, q * 1.6, 88 * v)
        i += 1
# violão leve (a folha de hoje)
def leve(t0, fim, q=.25, v=1.0):
    i = 0
    while t0 + i * q < fim - .05:
        a = [C, G_, AM, F][(i // 4) % 4]; t = t0 + i * q
        if i % 2 == 0: n(11, a[0] - (12 if a[0] > 40 else 0), t, q * .8, 82 * v); n(9, 36, t, .1, 60 * v)
        for k, p in enumerate(a[1:]): n(12, p + (0 if i % 2 else 12), t + k * .012, q * .7, 66 * v)
        if i % 2: n(9, 39, t, .08, 46 * v)
        n(9, 54, t + q / 2, .05, 38 * v); i += 1
    mel(t0, q, [(76, 1), (79, .5), (81, .5), (79, 1), (76, 1), (74, .5), (76, .5), (79, 1), (74, 2), (72, 1), (76, .5), (79, .5), (81, 1), (84, 1), (81, .5), (79, .5), (77, 1), (79, 2)] * 2, [(5, 0, 74), (4, 0, 78)], fim)
def coro(t, fim, ps, v=78): [n(15, p, t, fim - t, v) for p in ps]; [n(2, p, t, fim - t, v * .7) for p in ps]
# 1. gancho: espia, as folhas correm, a mão bate e a música morre
do, it, ba, g2, e2, co, a1 = w("G1", "dois") - .1, w("G1", "inteiro") + .55, w("G1", "não") + .02, T["G2"] - .1, w("G2", "terceira") - .08, w("G2", "contou"), T["A1"] - .1
espiao(0, do); q = (it - do) / 12
[n(c, 52 + i + d, do + i * q, q * .8, 84) for i in range(12) for c, d in ((1, 0), (14, 12), (5, 24))]; [n(9, 37, do + i * q, .05, 74) for i in range(12)]
espiao(it, ba - .1, .24); golpe(ba, [38, 50, 56, 59], 108, .35); n(9, 49, ba, .5, 70); [n(14, p, ba + .4 + i * .13, .11, 78) for i, p in enumerate((57, 56, 55))]
for i, ac in enumerate(([40, 55, 59, 64], [41, 57, 60, 65], [43, 59, 62, 67])): golpe(g2 + [0, .2, .4][i], ac, 80, .22)
leve(e2, a1, .21, .85); gliss(co, CEU, .04, 80)
# 2. o caminho
a2, vai, ea, a3, im, sa, b1 = T["A2"] - .08, w("A2", "vai"), w("A2", "E") - .06, T["A3"] - .08, w("A3", "Imagina") - .08, w("A3", "Sara"), T["B1"] - .1
mel(a1, .22, [(69, 1), (70, 1), (73, 1), (74, 1), (76, 2)], [(7, 0, 90), (12, -12, 60)], a2); n(13, 38, a1, .8, 92); coro(a2, vai, (50, 57, 62), 60); golpe(vai, [50, 57, 62, 66], 94, .5); gliss(vai, (62, 66, 69, 74, 78, 81), .04, 82)
[n(1, p, ea + .2 + i * .2, .1, 88) for i, p in enumerate((62, 61, 60, 59))]; [n(14, p, ea + .2 + i * .2, .16, 70) for i, p in enumerate((62, 61, 60, 59))]
caravana(a3, im); valsa(im, sa - .05, [C, G_], .2, 64); mel(im, .2, [(76, 1), (79, 1), (76, 1), (77, 1), (74, 1)], [(14, 0, 88)], sa - .05); golpe(sa, [40, 52, 56, 59, 62], 96, .4)
# 3. o buraco
b2, so, po, eb, jo, de, b3, ca, q1 = T["B2"] - .08, w("B2", "Só") - .08, w("B2", "poço"), w("B2", "E") - .06, w("B2", "jogar") + .06, w("B2", "dentro") + .1, T["B3"] - .08, w("B3", "casa") + .2, T["Q1"] - .08
bu = w("B1", "buraco"); rulo(b1, bu, 43, 40, 96); golpe(bu, [36, 48, 54, 57], 94, .5)
coro(b2, so, (53, 60, 65, 69), 62); mel(b2, .3, [(81, 1), (84, .5), (86, .5), (84, 1), (81, 1), (79, .5), (77, .5), (79, 1), (81, 2), (77, 1)], [(5, 0, 80), (3, 0, 84)], so); gliss(w("B2", "curvando"), (89, 84, 81, 77, 72, 69), .05, 76)
oompah(so, .24, [G_, D7], 2, po, 72, 11, 46); mel(so, .24, [(79, .5), (81, .5), (83, 1), (86, 1), (83, .5)], [(14, 0, 90)], po); golpe(po, [38, 50, 56], 84, .3)
mel(eb, .24, [(50, 1), (51, 1), (50, 1), (53, 1), (52, 1), (51, 1)], [(1, 0, 98), (6, -12, 76)], jo); golpe(jo, [38, 50, 53, 56, 59], 100, .3); [n(14, 84 - i * 2, jo + .08 + i * (de - jo - .1) / 14, .05, 84) for i in range(14)]; golpe(de + .02, [31, 43, 50], 112, .6)
leve(b3, w("B3", "você") - .1, .23, .8); rulo(w("B3", "você") - .1, ca, 43, 36, 96); golpe(ca, [40, 52, 56, 59, 62], 110, .35)
# 4. o convite: leve e animado, uma nota nova a cada tela
c1 = T["C1"] - .08; q = (c1 - q1) / 20; prog = [F, C, DM, Bb, C]
for i in range(20):
    a = prog[(i // 4) % 5]; t = q1 + i * q
    if i % 2 == 0: n(1, a[0], t, q * .8, 84); n(11, a[0] - (12 if a[0] > 40 else 0), t, q * .8, 82); n(9, 36, t, .1, 60)
    for k, p in enumerate(a[1:]): n(12, p, t + q / 2 + k * .012, q * .45, 64)
    n(9, 54, t + q / 2, .1, 46)
    if i % 2: n(9, 39, t, .1, 46)
mel(q1, q, [(81, .5), (79, .5), (77, 1), (72, .5), (74, .5), (77, 1), (76, .5), (77, .5), (79, 1), (76, 1), (72, 1), (77, .5), (79, .5), (81, 1), (82, .5), (81, .5), (77, 1), (74, .5), (77, .5), (82, 1), (81, 1), (79, 1), (76, 1), (79, .5), (81, .5), (84, 2)], [(5, 0, 72), (4, 0, 86)], c1 - .05)

# 5. a terceira: ele já contou
tf, c2, el, ab, v1 = w("C1", "já") + .05, T["C2"] - .08, w("C2", "Ele") - .08, w("C2", "quem") - .05, T["V1"] - .08
c3, d1 = T["C3"] - .06, T["D1"] - .08
leve(c1, tf, .21, .85); golpe(tf, [43, 50, 55], 70, .2); coro(tf + .3, c2, (55, 62, 67), 46)
espiao(c2, el - .04, .25, .9); rulo(el, ab, 43, 40, 100); gliss(ab, CEU, .04, 92); n(9, 49, ab + .1, 1.0, 72); coro(ab, v1, (53, 60, 65, 69, 72), 84); [n(8, p, ab + .1, .6, 84) for p in (60, 65, 69)]
coro(v1, c3, (48, 55, 60, 64, 67, 72), 88); gliss(v1, CEU, .06, 80); mel(v1 + .2, .5, [(76, 1), (79, 1), (84, 1.5), (83, .5)], [(3, 0, 88), (5, 0, 60)], c3)
leve(c3, d1, .22, .95)
# 6. eles também não foram sozinhos; a folha de hoje
ma, js, bq, dd, d2, ho, ra, f1 = w("D1", "mas") - .06, w("D1", "José") - .08, w("D1", "buraco"), w("D1", "Deus") - .15, T["D2"] - .08, w("D2", "Hoje") - .08, w("D2", "abre") + .05, T["F1"] - .08
caravana(d1, js, .3, .8); coro(ma, js, (50, 57, 62, 66), 74); gliss(ma, (62, 66, 69, 74, 78, 81), .05, 80)
[n(14, 84 - i * 2, js + i * (bq - js) / 12, .05, 80) for i in range(12)]; golpe(bq, [31, 43, 50], 104, .5); coro(dd, d2, (53, 60, 65, 69, 72), 84); gliss(dd, CEU, .05, 88)
espiao(d2, ho, .26, .85); leve(ho, f1, .23, 1.0); gliss(ra, CEU, .035, 86); n(9, 49, ra, .8, 66)
# 7. o envio e a volta pro começo
sf, fo = w("F1", "sofrendo") - .1, w("F1", "sete") + .42; lp = FIM - .2
oompah(f1, .23, [C, G_], 2, sf, 72, 11, 48); valsa(sf, fo - .04, [Am, DM, E7], .22, 62); mel(sf, .22, [(76, 1), (74, 1), (72, 1), (71, 2), (69, 1), (77, 1), (76, 1), (74, 1), (72, 2), (71, 1)], [(2, 0, 86), (14, 0, 64)], fo - .04)
golpe(fo, [48, 60, 64, 67], 96, .3); [n(14, 72 + i * 2, fo + .05 + i * .04, .05, 84) for i in range(8)]; leve(fo + .4, lp, .21, .9); espiao(lp, FIM - .01)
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
