"""Trilha do curto 19: composição própria em MIDI (perigo → rebobina → trote da jumenta → três paradas → revelação), tocada com o soundfont FluidR3 GM. Não gasta crédito.
Precisa de: apt-get install fluidsynth fluid-soundfont-gm.  Uso: python3 tools/musica_livramento19.py"""
import json, struct, subprocess, tempfile
EP = "episodios/curto-19-livramento/audio/"
W = json.load(open(EP + "words.json")); T = {b["id"]: b["start"] for b in W["blocks"]}; FIM = W["total"]
def w(b, t, n=1): return [x["start"] for x in W["words"] if x["block"] == b and x["text"].strip(".,:!?").lower() == t.lower()][n - 1]
ev = []
def n(ch, p, t, d, v): ev.extend([(t, 1, bytes([0x90 | ch, p, min(127, int(v))])), (t + d, 0, bytes([0x80 | ch, p, 0]))])
# celesta, pizzicato, cordas, harpa, piano, glock, tuba, fagote, metais, [9 bateria], clarinete, xilofone, violão, tímpano, coro, sinos
PROG = {0: 8, 1: 45, 2: 48, 3: 46, 4: 0, 5: 9, 6: 58, 7: 70, 8: 61, 10: 71, 11: 13, 12: 24, 13: 47, 14: 52, 15: 14}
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
def corre(t, fim, de, ate, chs, v0=70, v1=100):
    k = abs(ate - de) + 1; sg = 1 if ate > de else -1; d = (fim - t) / k
    for i in range(k): [n(c, de + sg * i + tr, t + i * d, d * .9, v0 + (v1 - v0) * i / k) for c, tr in chs]
def trote(t, q, fim, v=70):
    i = 0
    while t < fim - .05: n(9, 76 if i % 2 == 0 else 77, t, .1, v); n(9, 77, t + q / 2, .1, v - 22); t += q; i += 1
TROTE = [(72, .5), (76, .5), (79, .75), (76, .25), (77, .5), (74, .5), (71, 1), (72, .5), (76, .5), (79, .5), (84, .5), (79, 1), (0, 1)]
def espada(t, v=84): [n(15, p, t + i * .07, 1.0, v - 14) for i, p in enumerate((81, 88, 93))]; [n(5, p, t + i * .07, .8, v - 20) for i, p in enumerate((81, 88, 93))]
# 1. PERIGO: já começa no meio da ação
mo, ba, sa = w("G1", "morre"), w("G2", "batendo"), w("G2", "salvando") + .14
golpe(0, [38, 50, 57, 62, 65], 100, .3); t = .12
while t < mo - .04: k = int(t / .11); a = [50, 50, 53, 50, 56, 50, 53, 50][k % 8]; n(2, a, t, .1, 88 + 14 * t / mo); n(2, a - 12, t, .1, 84); n(1, a, t, .1, 88); t += .11
rulo(.3, mo - .03, 38, 34, 100); corre(mo - .55, mo - .02, 62, 74, [(11, 0), (2, 0)], 60, 104); golpe(mo + .02, [38, 50, 56, 59, 65], 116, .5); espada(mo, 96)
g2, g3, r1, a1 = T["G2"] - .08, T["G3"] - .08, T["R1"] - .12, T["A1"] - .1
q = .26; mel(g2, q, [(62, 1), (65, 1), (68, 1), (69, 1)], [(1, 0, 96), (7, -12, 88)], ba - .04); golpe(ba, [38, 50, 57, 62], 108, .3)
oompah(ba + .3, q, [DM, [40, 62, 67, 70]], 2, sa - .1, 74, 6, 0, True); corre(sa - .5, sa - .02, 74, 88, [(11, 0), (1, 0)], 66, 100); golpe(sa, [37, 49, 55, 58, 64], 104, .35)
q = (r1 - g3) / 8; mel(g3, q, [(57, .5), (0, .5), (57, .5), (60, .5), (59, .5), (58, .5), (57, 1), (57, .5), (0, .5), (62, .5), (61, .5), (60, .5), (59, .5), (56, 1)], [(7, -12, 100), (1, 0, 90), (6, -24, 66)], r1); oompah(g3, q, [AM, DM], 4, r1, 60, 1)
# 2. REBOBINA: corre pra trás
corre(r1, a1 - .04, 96, 60, [(11, 0), (0, 0), (1, 0)], 96, 58); n(13, 45, r1, .6, 84)
# 3. trote da jumenta, feliz, sem saber de nada
um, am, a2, de = w("A1", "Um") - .08, w("A1", "amaldiçoar") - .1, T["A2"] - .08, w("A2", "Deus") - .12
q = .3; mel(a1, q, TROTE, [(10, 0, 88), (1, 0, 78), (0, 12, 60)], um); oompah(a1, q, [C, G], 4, um, 70, 1); trote(a1, q, um)
q = (am - um) / 8; mel(um, q, [(67, .75), (67, .25), (72, 1), (76, 1.5), (72, .5), (74, .5), (76, .5), (77, 1), (79, 2)], [(8, 0, 88), (5, 12, 50)], am); oompah(um, q, [C, F, G], 3, am, 74, 6, 48, True)
cama(am, a2 - .04, [[38, 50, 53, 57], [37, 49, 55, 58]], 78); rulo(am, a2 - .06, 38, 44, 84); mel(am + .12, .2, [(65, 1), (62, 1), (58, 1), (55, 2)], [(7, -12, 92), (8, -12, 62)], a2)
q = .29; mel(a2, q, TROTE, [(10, 0, 86), (1, 0, 78)], de); oompah(a2, q, [C, G], 4, de, 68, 1); trote(a2, q, de)
b1 = T["B1"] - .08; [n(2, p, de, b1 - de - .03, 72) for p in (36, 43, 48, 51)]; [n(14, p, de + .1, b1 - de - .1, 62) for p in (60, 63, 67)]; n(13, 36, de, 1.2, 96); rulo(de + .5, b1 - .05, 36, 36, 84)
# 4. as três paradas: mesmo desenho, um tom acima de cada vez
def parada(ini, corre_t, queda, apanha, tr, fim, brilho):
    [n(2, p + tr, ini, corre_t - ini, 56) for p in (45, 57, 64)]; espada(brilho, 92); n(1, 45 + tr, ini, .3, 92)
    q = .27; mel(corre_t, q, TROTE, [(10, tr, 84), (1, tr, 78)], queda - .3); oompah(corre_t, q, [[x + tr for x in C], [x + tr for x in G]], 4, queda - .3, 66, 1); trote(corre_t, q, queda - .3)
    corre(queda - .3, queda - .02, 84 + tr, 70 + tr, [(11, 0), (1, 0)], 92, 74); golpe(queda, [38 + tr, 50 + tr, 56 + tr, 59 + tr], 100, .3)
    if apanha: mel(queda + .4, .2, [(57, 1), (56, 1), (55, 1), (54, 1), (53, 1), (52, 1)], [(7, tr - 12, 90)], apanha - .1); golpe(apanha, [38 + tr, 50 + tr, 57 + tr, 62 + tr], 106, .3); mel(apanha + .3, .16, [(64, 1), (60, 1), (57, 2)], [(10, tr, 80)], fim)
b2, c1, c2, d1, d2, d3, q1 = (T[k] - .08 for k in ("B2", "C1", "C2", "D1", "D2", "D3", "Q1"))
parada(b1, w("B1", "a") - .1, w("B1", "sai") + .58, w("B1", "apanha"), 0, b2, b1 + .45)
der = w("B2", "deram"); q = (der - b2) / 6; mel(b2, q, [(72, 1), (76, 1), (79, 1), (77, 1), (76, 1), (74, 1)], [(0, 12, 84), (12, 0, 70)], der - .05); oompah(b2, q, [C, G], 3, der - .05, 62, 12)
golpe(der + .02, [43, 55, 58, 61], 88, .3); mel(der + .35, .22, [(67, 1), (66, 1), (65, 1), (64, 2)], [(8, 0, 80), (7, -12, 74)], c1)
parada(c1, w("C1", "ela"), w("C1", "esmaga") + .04, w("C1", "apanha"), 2, c2, c1 + .45)
ac = w("C2", "acabou"); mel(c2, .24, [(76, 1), (81, 1), (79, 1), (76, 1)], [(3, 0, 84), (0, 0, 70)], ac - .04); cama(c2, ac, [[53, 60, 65, 69]], 58); golpe(ac, [40, 52, 55, 61], 82, .3); mel(ac + .15, .27, [(76, 1), (74, 1), (72, 1), (71, 2)], [(2, 0, 84), (4, 0, 74)], d1); cama(ac + .1, d1 - .04, [[45, 57, 60, 64]], 60)
parada(d1, w("D1", "ela") - .05, w("D1", "deita") + .05, None, 4, d2, d1 + .45)
tv = w("D1", "trava"); mel(w("D1", "deita") + .45, .24, [(61, 1), (60, 1), (59, 1), (58, 1), (57, 2)], [(7, -12, 92), (6, -24, 70)], d2)
nao = w("D2", "não"); mel(d2, .2, [(79, 1), (84, 1), (83, 1), (84, 1), (79, 1)], [(0, 0, 90), (12, 0, 76)], nao - .06); oompah(d2, .2, [C], 4, nao - .06, 64, 12)
golpe(nao - .02, [41, 53, 56, 59], 86, .25); q = (d3 - nao) / 7; mel(nao + .2, q, [(60, .5), (0, .5), (59, .5), (0, .5), (58, .5), (0, .5), (57, .5), (0, .5), (56, 2)], [(7, -12, 92), (1, 0, 80)], d3)
va, ea, fa = w("D3", "vara"), w("D3", "E") - .05, w("D3", "fala"); rulo(d3, va - .05, 38, 44, 108); corre(d3 + .1, va - .03, 58, 72, [(2, 0), (1, 0)], 60, 100); golpe(va, [38, 50, 57, 62, 66], 118, .35)
n(7, 45, ea + .3, .3, 84); n(7, 44, ea + .75, .5, 80); golpe(fa + .02, [40, 52, 56, 59, 64, 68, 74], 116, .5); [n(8, p, fa + .02, .5, 104) for p in (64, 68, 74)]
# 5. EU QUERO: leve e feliz
e1 = T["E1"] - .08; q = (e1 - q1) / 20; prog = [C, G, AM, F, C]
for i in range(20):
    a = prog[(i // 4) % 5]; t = q1 + i * q
    if i % 2 == 0: n(1, a[0], t, q * .8, 84); n(12, a[0], t, q, 70)
    for k, p in enumerate(a[1:]): n(12, p, t + q / 2 + k * .012, q * .45, 62)
    n(9, 54, t + q / 2, .1, 44)
    if i % 2: n(9, 39, t, .1, 40)
mel(q1, q, [(72, .5), (76, .5), (79, 1), (76, 1), (72, 1), (74, .5), (77, .5), (79, 1), (74, 2), (76, .5), (79, .5), (84, 1), (79, 1), (76, 1), (77, .5), (79, .5), (81, 1), (79, 1), (77, 1), (76, .5), (79, .5), (84, 1), (0, 2)], [(5, 0, 74), (0, 0, 84)], e1 - .05)
# 6. ela fala: tristinha e fofa; conta os três galos
pr, me, bt, tr = w("E1", "pra") - .08, w("E1", "me"), w("E1", "bater"), w("E1", "três"); e2, e3, e4, el = T["E2"] - .08, T["E3"] - .08, T["E4"] - .08, w("E4", "ele") - .08
q = (pr - e1) / 7; mel(e1, q, [(69, 1), (72, .5), (71, .5), (69, 1), (64, 1), (65, 1), (64, 2)], [(10, 0, 92), (4, 0, 60)], pr); cama(e1, pr, [[45, 57, 60, 64], [41, 53, 57, 60]], 60)
cama(pr, e2, [[40, 56, 59, 64]], 58)
for i, t in enumerate((me, bt, tr)): [n(c, 64 + 4 * i, t, .4, 100) for c in (1, 11, 4)]; n(13, 40 + 2 * i, t, .4, 78)
# 7. os olhos se abrem → o anjo
an, es = w("E3", "anjo"), w("E3", "espada"); ab = w("E2", "abriu")
[n(2, p, e2, e3 - e2, 60) for p in (41, 53, 60)]; [n(14, p, ab, e3 - ab, 70) for p in (65, 69, 72)]
for k, p in enumerate((53, 57, 60, 65, 69, 72, 77, 81, 84, 89)): n(3, p, ab + k * .06, 1.2, 80 + 2 * k)
rulo(ab + .2, an - .06, 41, 30, 112); [n(2, p, e3, an - e3, 84) for p in (43, 55, 62, 67)]
AN = [([36, 48, 55, 60, 64], an), ([41, 53, 60, 65, 69], an + .75), ([43, 55, 62, 67, 71], es)]
for i, (a, t) in enumerate(AN): f = AN[i + 1][1] if i < 2 else e4; [n(c, p, t, f - t, 96) for p in a for c in (2, 8)]; [n(14, p + 12, t, f - t, 92) for p in a[2:]]; n(13, a[0], t, 1, 108); n(6, a[0], t, f - t, 90)
mel(an, .375, [(79, 1), (84, 1), (81, 1), (84, 1)], [(8, 0, 104), (5, 12, 70)], es); mel(es, .3, [(83, 1), (86, 2)], [(8, 0, 108), (5, 0, 74)], e4)
for i, t in enumerate((e4 - .02, w("E4", "desviasse") - .1, w("E4", "três") - .12)): golpe(t + .24, [38 + 2 * i, 50 + 2 * i, 57 + 2 * i, 62 + 2 * i], 98, .3); espada(t + .1, 80); corre(t, t + .22, 69 + 2 * i, 76 + 2 * i, [(11, 0)], 70, 92)
f1 = T["F1"] - .24; [n(2, p, el, f1 - el - .06, 72) for p in (36, 48, 55, 58)]; mel(el + .1, .22, [(60, 1), (58, 1), (55, 1), (48, 2)], [(7, -12, 92), (6, -12, 74)], f1)
# 8. a vaga, o namoro, o carro: três golpes; depois o alívio
for i, (k, d) in enumerate((("F1", .22), ("F2", .1), ("F3", .1))):
    t = T[k]; fim = T["F" + str(i + 2)] - (.3 if i < 2 else .12); golpe(t + d, [41 - i, 53 - i, 56 - i, 59 - i, 62 - i], 100, .35); mel(t + d + .28, .1, [(65 - i, 1), (64 - i, 1), (63 - i, 1), (62 - i, 3)], [(8, 0, 88), (7, -12, 80)], fim)
f4, lv, f5 = T["F4"] - .1, w("F4", "Era") - .05, T["F5"] - .1; cama(f4, lv - .02, [[43, 55, 62, 65]], 70); rulo(f4 + .2, lv - .05, 43, 24, 84)
for k, p in enumerate((60, 64, 67, 72, 76, 79, 84, 88)): n(3, p, lv + k * .045, 1.1, 92)
d = (f5 - lv) / 2; [n(c, p, lv + i * d, d, 84) for i, a in enumerate(([48, 55, 60, 64], [41, 53, 60, 69])) for p in a for c in (2, 14)]; mel(lv, d / 2, [(79, 1), (84, 1), (81, 1), (84, 1)], [(5, 0, 84), (0, 0, 88), (8, -12, 72)], f5); n(13, 48, lv, .9, 90)
# 9. manda: o trote em maior; termina suspenso e emenda no perigo
q = .27; mel(f5, q, TROTE, [(10, 0, 88), (0, 12, 84), (1, 0, 80)], FIM - .5); oompah(f5, q, [C, G, AM, G], 2, FIM - .5, 72, 1, 46); trote(f5, q, FIM - .5, 60); corre(FIM - .5, FIM - .02, 58, 73, [(2, 0), (1, 0), (11, 0)], 60, 104)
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
