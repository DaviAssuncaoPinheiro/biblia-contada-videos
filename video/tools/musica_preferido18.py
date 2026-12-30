"""Trilha do curto 18: composição própria em MIDI (tema curioso em lá menor, pizzicato + celesta), tocada com o soundfont FluidR3 GM. Não gasta crédito.
Precisa de: apt-get install fluidsynth fluid-soundfont-gm.  Uso: python3 tools/musica_preferido18.py"""
import json, struct, subprocess, tempfile
EP = "episodios/curto-18-preferido/audio/"
W = json.load(open(EP + "words.json")); T = {b["id"]: b["start"] for b in W["blocks"]}; FIM = W["total"]
def w(b, t, n=1): return [x["start"] for x in W["words"] if x["block"] == b and x["text"].strip(".,:!?").lower() == t.lower()][n - 1]
ev = []
def n(ch, p, t, d, v): ev.extend([(t, 1, bytes([0x90 | ch, p, min(127, int(v))])), (t + d, 0, bytes([0x80 | ch, p, 0]))])
# celesta, pizzicato, cordas, harpa, piano, glock, tuba, fagote, metais, [9 bateria], clarinete, xilofone, violão, tímpano, flauta, sinos
PROG = {0: 8, 1: 45, 2: 48, 3: 46, 4: 0, 5: 9, 6: 58, 7: 70, 8: 61, 10: 71, 11: 13, 12: 24, 13: 47, 14: 73, 15: 14}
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
TEMA = [(69, .5), (72, .5), (76, 1), (74, .5), (72, .5), (71, 1), (68, .5), (71, .5), (74, 1), (72, .5), (71, .5), (69, 1)]
# 1. gancho: o tema curioso
t0, t1 = 0, T["H2"] - .08; q = (t1 - t0) / 8
mel(0, q, TEMA, [(0, 12, 108), (1, 0, 100)], t1); oompah(0, q, [AM, E7], 4, t1, 76, 1, 44); n(13, 45, 0, .8, 92)
t0, t1 = t1, T["H3"] - .08; am = w("H2", "amor"); q = (am - t0) / 7
mel(t0, q, [(72, .5), (69, .5), (72, 1), (74, .5), (77, .5), (74, 1), (71, .5), (74, .5), (79, 1), (77, .5), (74, .5)], [(0, 12, 100), (1, 0, 92)], am); oompah(t0, q, [AM, DM, G], 2, am - .05, 70, 1, 40)
for k, p in enumerate((60, 64, 67, 72, 76, 79)): n(3, p, am + k * .055, .9, 84)
n(5, 84, am + .33, .6, 74)
cx = w("H3", "caixa"); p, t = 57, t1
while t < cx - .1: n(1, p, t, .1, 72 + (p - 57) * 4); n(7, p - 12, t, .1, 66); p += 1; t += .125
golpe(cx + .04, [45, 57, 60, 63], 92, .3)
# 2. Eli: pé ante pé
FURT = [(57, .5), (0, .5), (60, .5), (0, .5), (59, .5), (58, .5), (57, .5), (0, .5), (52, .5), (0, .5), (56, .5), (0, .5), (57, 1), (0, 1)]
a1, fi, sab = T["A1"] - .08, w("A2", "filhos") - .16, w("A2", "E") - .12; q = (fi - a1) / 9
mel(a1, q, FURT, [(7, -12, 96), (1, 0, 92)], fi); mel(a1 + 7 * q, q, [(69, .5), (71, .5), (72, .5), (68, .5)], [(10, 0, 70)], fi)
q = (sab - fi) / 8; mel(fi, q, TEMA, [(11, 12, 74), (10, 0, 72)], sab); oompah(fi, q, [AM, E7], 4, sab, 70, 1)
a3 = T["A3"] - .1; [n(2, p, sab + .12, a3 - sab - .2, 58) for p in (51, 57, 60, 66)]; golpe(sab + .1, [45, 57, 60, 66], 74, .3)
so, dois, dia = w("A3", "e"), w("A3", "Os") - .12, w("A3", "dia")
mel(a3, .19, [(57, 1), (56, 1), (57, 1), (60, 1), (57, 1)], [(7, -12, 92), (1, 0, 84)], so); mel(so, .24, [(56, 1), (55, 1), (54, 1)], [(10, 0, 74)], dois)
b1 = T["B1"] - .1; cama(dois, b1 - .05, [[45, 57, 60, 64], [41, 53, 57, 60]], 66); mel(dois, .5, [(69, 1), (68, 1), (64, 1), (60, 2)], [(4, 0, 72)], b1); n(15, 57, dia, 1.1, 74)
# 3. Davi: marcha de rei
b2, mas, b3 = T["B2"] - .1, w("B2", "Mas") - .12, T["B3"] - .1; q = (b2 - b1) / 8
mel(b1, q, [(65, .75), (65, .25), (69, 1), (72, 1.5), (69, .5), (70, .5), (69, .5), (67, .5), (70, .5), (69, 1), (65, 1)], [(8, 0, 84), (5, 12, 52)], b2); oompah(b1, q, [F, G, F, C], 2, b2, 72, 6, 48, True)
ch = w("B2", "gigante") + .22; rulo(b2, ch - .05, 41, 40, 96); mel(b2, .22, [(53, 1), (56, 1), (59, 1), (62, 1), (65, 1)], [(2, 0, 76)], ch - .05); golpe(ch, [41, 53, 57, 60, 65], 104, .4)
mel(ch + .12, .12, [(72, 1), (72, 1), (77, 3)], [(8, 0, 88)], mas)
q = (b3 - mas) / 7; mel(mas, q, [(65, .5), (0, .5), (64, .5), (0, .5), (63, .5), (62, .5), (60, 1), (65, .5), (69, .5), (72, .5), (69, .5), (65, 1)], [(10, 0, 82), (1, 0, 88)], b3); oompah(mas, q, [F, F, C, F], 2, b3, 60, 1)
qs, tr, ac = w("B3", "e") - .1, w("B3", "trono"), w("B3", "Acabou") - .1
for k, p in enumerate((60, 62, 64, 65, 67, 69, 71, 72, 74, 76)): n(11, p, b3 + k * (qs - b3) / 10, .1, 66 + 4 * k); n(1, p - 12, b3 + k * (qs - b3) / 10, .1, 66 + 4 * k)
rulo(qs, tr - .02, 50, 40, 86); golpe(tr, [38, 50, 57, 62, 65], 96, .35); q = (ac - tr - .4) / 4; mel(tr + .4, q, [(62, .75), (62, .25), (65, 1), (69, 1), (65, 1)], [(8, 0, 74), (7, -12, 74)], ac); oompah(tr + .4, q, [DM], 4, ac, 66, 6, 0, True)
q1 = T["Q1"] - .1; golpe(ac + .35, [38, 50, 53, 57], 88, .5); [n(2, p, ac + .35, q1 - ac - .45, 50) for p in (50, 57, 62, 65)]
# 4. pausa do EU QUERO: leve e feliz
c1 = T["C1"] - .08; q = (c1 - q1) / 18
prog = [C, G, AM, F]
for i in range(18):
    a = prog[(i // 4) % 4]; t = q1 + i * q
    if i % 2 == 0: n(1, a[0], t, q * .8, 84); n(12, a[0], t, q, 70)
    for k, p in enumerate(a[1:]): n(12, p, t + q / 2 + k * .012, q * .45, 62)
    n(9, 54, t + q / 2, .1, 44)
    if i % 2: n(9, 39, t, .1, 40)
mel(q1, q, [(72, .5), (76, .5), (79, 1), (76, 1), (72, 1), (74, .5), (77, .5), (79, 1), (74, 2), (76, .5), (79, .5), (84, 1), (79, 1), (76, 1), (77, .5), (79, .5), (81, 1), (79, 2), (76, 1), (79, 1)], [(5, 0, 74), (0, 0, 84)], c1 - .05)
# 5. a caixa abre
ab = w("C1", "abre") + .04; c2, c3 = T["C2"] - .06, T["C3"] - .1
rulo(c1, ab - .03, 43, 34, 92); rulo(c1, ab - .03, 38, 20, 62, 9, .05); [n(13, p, ab, .8, 88) for p in (36, 48)]; [n(2, p, ab, c2 - ab + .1, 74) for p in (48, 60, 64, 67, 72)]
for k, p in enumerate((60, 64, 67, 72, 76, 79, 84, 88)): n(3, p, ab + k * .045, 1.1, 92)
q = (c3 - c2) / 8
for i in range(8):
    a = [C, F, G, C][i // 2]
    for k, p in enumerate((a[0], a[1], a[2], a[3])): n(3, p, c2 + (i + k / 4) * q, q, 70)
cama(c2, c3 - .05, [[52, 60, 67], [53, 60, 69], [55, 62, 71], [52, 60, 67]], 58); mel(c2, q, [(76, 1), (79, 1), (81, 1.5), (79, .5), (77, .5), (74, .5), (71, 1), (72, 2)], [(14, 0, 82)], c3 - .05)
# 6. os irmãos
c4, poco, ve, c5 = T["C4"] - .1, w("C4", "poço") - .02, w("C4", "venderam") - .2, T["C5"] - .1; q = (c4 - c3) / 12
for i in range(24):
    a = [45, 45, 41, 40][i // 6]; n(2, a, c3 + i * q / 2, q * .3, 84 if i % 3 == 0 else 62); n(1, a, c3 + i * q / 2, q * .3, 84 if i % 3 == 0 else 62)
mel(c3 + 2 * q, q, [(69, 1), (68, .5), (69, .5), (72, 1), (71, 2), (69, 1), (65, 1), (68, 2)], [(7, -12, 78), (10, 0, 54)], c4)
p, t = 81, c4 + .2
while t < poco - .03: n(11, p, t, .08, 76); n(1, p - 12, t, .08, 76); p -= 2; t += .078
golpe(poco, [40, 52, 55, 58], 98, .4)
q = (c5 - ve) / 6; mel(ve, q, [(64, .5), (65, .5), (68, .5), (69, .5), (71, .75), (69, .25), (68, .5), (65, .5), (64, 2)], [(10, 0, 88)], c5); oompah(ve, q, [[40, 59, 64, 68]], 2, c5, 64, 1, 52)
# 7. a virada: o tema volta devagar, no piano
ter, pr, f2 = w("C5", "ter"), w("C5", "preferido"), T["F2"] - .1
[n(2, p, c5 + .05, ter - c5, 52) for p in (52, 64)]; n(4, 76, c5 + .05, .9, 62)
q = (f2 - pr) / 8; cama(pr, f2 - .05, [[41, 53, 60, 69], [43, 55, 62, 71], [45, 57, 60, 64], [41, 53, 57, 65]], 62)
for i, a in enumerate((F, G, AM, F)): [n(4, x, pr + (2 * i + k * .5) * q, q, 58) for k, x in enumerate((a[0], a[1], a[2], a[1]))]
mel(pr, q, [(69, .5), (72, .5), (76, 1), (74, .5), (72, .5), (71, 1), (72, .5), (76, .5), (81, 1), (79, .5), (76, .5), (77, 1)], [(4, 0, 90), (3, 0, 54)], f2, 1.1)
# 8. grupo da família: o tema em maior; termina suspenso e emenda no começo
q = (FIM - f2) / 14; mel(f2, q, [(72, .5), (76, .5), (79, 1), (77, .5), (76, .5), (74, 1), (71, .5), (74, .5), (77, 1), (76, .5), (74, .5), (72, 1), (69, .5), (72, .5), (76, 1), (74, .5), (72, .5), (71, 1), (68, 1), (71, 1)], [(0, 12, 100), (1, 0, 96), (5, 0, 46)], FIM - .04)
oompah(f2, q, [C, C, G, C, AM, E7, E7], 2, FIM - .04, 72, 1, 46)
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
