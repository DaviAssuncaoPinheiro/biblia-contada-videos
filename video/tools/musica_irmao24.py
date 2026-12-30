"""Trilha do curto 24: composição própria em MIDI (forró de churrasco com sanfona, zabumba e triângulo; piano sozinho na briga; coro e cordas na virada), tocada com o soundfont FluidR3 GM. Não gasta crédito.
A música é a festa: toca alto quando a gente vê o churrasco, some quando ele não entra, e só volta no convite.
Precisa de: apt-get install fluidsynth fluid-soundfont-gm.  Uso: python3 tools/musica_irmao24.py"""
import json, struct, subprocess, tempfile
EP = "episodios/curto-24-irmao/audio/"
W = json.load(open(EP + "words.json")); T = {b["id"]: b["start"] for b in W["blocks"]}; FIM = W["total"]
def w(b, t, n=1): return [x["start"] for x in W["words"] if x["block"] == b and x["text"].strip(".,:!?").lower() == t.lower()][n - 1]
ev = []
def n(ch, p, t, d, v): ev.extend([(t, 1, bytes([0x90 | ch, p, min(127, int(v))])), (t + d, 0, bytes([0x80 | ch, p, 0]))])
# sanfona, pizzicato, cordas, harpa, piano, glock, tuba, oboé, metais, [9 bateria], guitarra (vira órgão no fim), baixo, violão, tímpano, clarinete, coro
PROG = {0: 21, 1: 45, 2: 48, 3: 46, 4: 0, 5: 9, 6: 58, 7: 68, 8: 61, 10: 25, 11: 33, 12: 24, 13: 47, 14: 71, 15: 52}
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
# forró da festa: sanfona, triângulo, zabumba, baixo e violão de aço
FOR = [(79, .5), (76, .5), (79, .5), (81, .5), (79, 1), (76, .5), (72, .5), (74, .5), (76, .5), (77, .5), (76, .5), (74, 1.5), (0, .5), (77, .5), (74, .5), (77, .5), (79, .5), (77, 1), (74, .5), (71, .5), (72, .5), (74, .5), (76, .5), (74, .5), (72, 1.5), (0, .5)]
def forro(t0, fim, q=.42, v=1.0, melodia=True, tr=0):
    if melodia: mel(t0, q, FOR * 3, [(0, tr, 88 * v), (0, tr - 5, 46 * v)], fim)
    i = 0; ac = [C, G_, G_, C]
    while t0 + i * q / 4 < fim - .04:
        t = t0 + i * q / 4; r = i % 8; a = ac[(i // 16) % 4]
        n(9, 81 if r % 4 == 2 else 80, t, .05, (52 if r % 4 == 2 else 34) * v)
        if r in (0, 3): n(9, 41 if r == 0 else 43, t, .12, (98 if r == 0 else 82) * v)
        if r == 6: n(9, 62, t, .08, 70 * v)
        if r in (0, 3, 6): n(11, a[0] - (12 if a[0] > 40 else 0) + (7 if r == 6 else 0) + tr, t, q * .3, 92 * v)
        if r in (2, 6): [n(10, p + tr, t + k * .01, q * .2, 60 * v) for k, p in enumerate(a[1:])]
        i += 1
def piano(t0, fim, ac, d, v=62):
    i = 0
    while t0 + i * d < fim - .1:
        a = ac[i % len(ac)]; t = t0 + i * d
        [n(4, p, t + k * d / 4, min(d * 1.1, fim - t - k * d / 4) if fim - t - k * d / 4 > .1 else .1, v - 6 * (k > 0)) for k, p in enumerate((a[0], a[1], a[2], a[3])) if t + k * d / 4 < fim - .08]; i += 1
# 1. gancho: sala tensa, o dinheiro voando, a festa
vi, to, e, ch, g2, er, a1 = w("G1", "vivo"), w("G1", "Torrou") - .08, w("G1", "E") - .08, w("G1", "churrasco"), T["G2"] - .06, w("G2", "errado"), T["A1"] - .06
[n(c, p + d, i * .2, .12, 92) for i, p in enumerate((52, 55, 59, 58, 57, 55, 54, 51)) if i * .2 < vi - .1 for c, d in ((1, 0), (14, 12))]; golpe(vi, [40, 52, 56, 59, 62], 98, .4)
oompah(to, .19, [C, G_], 2, e, 78, 11, 60, True); mel(to, .19, [(84, .5), (86, .5), (88, 1), (91, 1), (88, .5), (86, .5), (84, 1), (86, 1)], [(0, 0, 92), (5, 0, 80)], e)
forro(e, g2, .42, 1.05); n(9, 49, ch, .8, 74); [n(8, p, ch, .35, 80) for p in (60, 64, 67)]
[n(1, p, g2 + i * .2, .1, 88) for i, p in enumerate((64, 63, 62)) if g2 + i * .2 < er - .1]; golpe(er, [43, 55, 59, 65], 78, .3)
# 2. eu fiquei: trabalho sem festa nenhuma
bo, me, co, a2, ne, es, b1 = w("A1", "eu", 2) - .06, w("A1", "levava") - .06, w("A1", "consertava") - .06, T["A2"] - .06, w("A2", "Nenhuma"), w("A2", "Nem") - .08, T["B1"] - .08
oompah(a1, .24, [Am, E7, DM, E7], 4, a2, 66, 1, 30); mel(a1, .24, [(69, 1), (72, .5), (71, .5), (69, 1), (68, 1), (69, .5), (71, .5), (72, 1), (74, .5), (72, .5), (71, 1), (69, 1), (68, .5), (69, .5), (71, 1), (74, 1), (72, .5), (71, .5), (69, 2)], [(14, 0, 88), (1, 0, 70)], a2)
rulo(a2, ne, 43, 34, 96); golpe(ne, [40, 52, 56, 59], 104, .4); [n(14, p, ne + .32 + i * .14, .12, 82) for i, p in enumerate((57, 56, 55, 52)) if ne + .32 + i * .14 < es]
mel(es, .3, [(76, 1), (74, 1), (72, .5), (71, .5), (69, 2)], [(7, 0, 74), (4, -12, 56)], b1)
# 3. a festa: longe, e cada vez mais perto
ec, q_, b2, b3, an, c1 = w("B1", "escuto") - .1, w("B1", "Que") - .04, T["B2"] - .06, T["B3"] - .06, w("B3", "anel"), T["C1"] - .06
forro(b1, ec, .42, .5); forro(ec, b2, .42, .85); forro(b2, b3, .42, 1.15, tr=2); forro(b3, c1, .42, 1.0, tr=2); gliss(b3 + .1, (74, 78, 81, 86, 90), .04, 74); gliss(an, (86, 90, 93, 98), .04, 78)
# 4. não entrei: a festa vira só o tum-tum do outro lado da parede; piano sozinho
sa, c2, vo, n1 = w("C1", "E") - .05, T["C2"] - .06, w("C2", "E") - .06, T["N1"] - .06
i = 0
while c1 + i * .42 < c2 - .1: n(9, 41, c1 + i * .42, .1, 44); n(11, 36, c1 + i * .42, .2, 44); i += 1
piano(c1 + .1, n1 - .15, [Am, F, C, E7], 1.05, 70); cama(c2, vo, [[45, 57, 60, 64], [41, 57, 60, 65]], 44); cama(vo, n1 - .1, [[38, 57, 62, 65], [40, 56, 59, 64]], 58); rulo(vo + .5, n1 - .1, 45, 20, 66)
# 5. a virada
an2, ch2, no, qm, je, n2, qs, q1 = w("N1", "anos"), w("N1", "O") - .06, w("N1", "novilho"), w("N1", "E") - .06, w("N1", "Jesus"), T["N2"] - .06, w("N2", "Quase") - .08, T["Q1"] - .08
gliss(n1, CEU, .045, 92); mel(n1 + .1, .3, [(69, 1), (70, .5), (73, .5), (74, 1), (76, 1.5)], [(7, 0, 92), (12, -12, 66)], ch2); golpe(an2, [38, 50, 57, 62], 96, .5)
oompah(ch2, .2, [G_, D7], 2, no, 68, 11, 40); golpe(no, [43, 55, 58, 61], 84, .25); [n(6, p, no + .3 + i * .16, .14, 78) for i, p in enumerate((46, 45)) if no + .3 + i * .16 < qm]
coro(qm, je, (50, 57, 62), 58); coro(je, n2, (53, 60, 65, 69, 72), 86); gliss(je, CEU, .05, 90); [n(8, p, je, .7, 78) for p in (60, 65, 69)]
piano(n2, qs, [C, G_], .8, 72); piano(qs, q1, [Am, E7], .9, 70); cama(qs, q1, [Am, E7], 50)
# 6. o convite: leve e animado
c1 = T["P1"] - .1; q = (c1 - q1) / 20; prog = [F, C, DM, Bb, C]
for i in range(20):
    a = prog[(i // 4) % 5]; t = q1 + i * q
    if i % 2 == 0: n(1, a[0], t, q * .8, 84); n(11, a[0] - (12 if a[0] > 40 else 0), t, q * .8, 82); n(9, 36, t, .1, 60)
    for k, p in enumerate(a[1:]): n(12, p, t + q / 2 + k * .012, q * .45, 64)
    n(9, 54, t + q / 2, .1, 46)
    if i % 2: n(9, 39, t, .1, 46)
mel(q1, q, [(81, .5), (79, .5), (77, 1), (72, .5), (74, .5), (77, 1), (76, .5), (77, .5), (79, 1), (76, 1), (72, 1), (77, .5), (79, .5), (81, 1), (82, .5), (81, .5), (77, 1), (74, .5), (77, .5), (82, 1), (81, 1), (79, 1), (76, 1), (79, .5), (81, .5), (84, 2)], [(5, 0, 72), (4, 0, 86)], c1 - .05)
# 7. a resposta do pai: piano, cordas, coro
tu, te, n3, de, sv, du, n4, ab, ou, bs, n5, ni, en, f1 = w("P1", "Tudo") - .06, w("P1", "teu"), T["N3"] - .06, w("N3", "Deus"), w("N3", "E") - .06, w("N3", "duas"), T["N4"] - .06, w("N4", "abraçar"), w("N4", "Outra") - .06, w("N4", "buscar"), T["N5"] - .06, w("N5", "Ninguém") - .06, w("N5", "entrou"), T["F1"] - .06
piano(c1, n3, [F, C, G_, C], .98, 78); cama(c1, tu, [F], 42); cama(tu, n3, [G_, C], 62); gliss(te, (72, 76, 79, 84), .05, 76)
coro(n3, sv, (53, 60, 65, 69, 72), 82); gliss(de, CEU, .05, 90); [n(8, p, de, .6, 80) for p in (60, 65, 69)]
piano(sv, n4, [DM, G_], .9, 74); [golpe(t, [43, 55, 59, 62], 60, .25) for t in (w("N3", "saiu"), du)]
rulo(n4, ab, 43, 28, 70); cama(ab, ou, [C, G_], 74); mel(ab, .42, [(76, 1), (79, 1), (84, 1.5), (83, .5), (79, 1)], [(3, 0, 90), (2, 0, 70)], ou); rulo(ou, bs, 41, 28, 70); cama(bs, n5, [F, C], 80); coro(bs, n5, (53, 60, 65, 69), 66); mel(bs, .42, [(81, 1), (84, 1), (89, 1.5), (88, .5), (84, 1)], [(3, 0, 92), (2, 0, 74)], n5)
piano(n5, ni, [AM, F], .9, 68); [n(1, p, ni + i * .24, .12, 78) for i, p in enumerate((57, 59, 60, 62, 64, 65, 66, 67)) if ni + i * .24 < en]; [n(2, p, en, f1 - en, 66) for p in (55, 59, 62, 65)]
# 8. o envio: a festa volta, e emenda no começo
ma, cs, lp = w("F1", "Manda") - .08, w("F1", "costas"), FIM - .2
golpe(w("F1", "entrava"), [43, 55, 59, 65], 86, .3); forro(ma, lp, .42, 1.05); golpe(cs, [48, 60, 64, 67], 92, .3)
[n(c, 52 + d, lp, .12, 92) for c, d in ((1, 0), (14, 12))]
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
