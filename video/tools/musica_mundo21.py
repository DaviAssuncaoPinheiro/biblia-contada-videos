"""Trilha do curto 21: composição própria em MIDI (piseiro de sanfona, violão romântico, banda da Babilônia, coral), tocada com o soundfont FluidR3 GM. Não gasta crédito.
A música faz parte da cena: para quando o pastor aparece, é cortada em "tira esse barulho" e troca quando ele entra no carro.
Precisa de: apt-get install fluidsynth fluid-soundfont-gm.  Uso: python3 tools/musica_mundo21.py"""
import json, struct, subprocess, tempfile
EP = "episodios/curto-21-musica/audio/"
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
Q = .3846  # 156 bpm: o carro ginga no mesmo passo
SANF = [(74, .5), (71, .5), (74, .5), (76, .5), (79, 1), (76, .5), (74, .5), (72, .5), (74, .5), (72, .5), (69, .5), (66, 1), (69, .5), (72, .5),
        (71, .5), (67, .5), (71, .5), (74, .5), (76, 1), (74, .5), (71, .5), (72, .5), (71, .5), (69, .5), (72, .5), (71, 1), (67, 1)]
def piseiro(t0, de, fim, v=1.0, q=Q, mel_=True):
    """piseiro de sanfona próprio, em sol; compasso começa em t0 e só soa entre de e fim"""
    def m(ch, p, t, d, vel):
        if de - .01 <= t < fim - .03: n(ch, p, t, min(d, fim - t), vel * v)
    ac, i = [G_, D7, EM, C_], 0
    while t0 + i * q < fim:
        t, a = t0 + i * q, ac[(i // 4) % 4]
        if i % 2 == 0: m(11, a[0], t, q * .7, 104); m(9, 36, t, .1, 108); m(11, a[0], t + q * .75, q * .3, 92); m(9, 36, t + q * .75, .1, 88)
        else: m(11, a[0] + 7, t, q * .8, 96); m(9, 38, t, .1, 74); m(9, 36, t + q * .5, .1, 84)
        for u in (0, .25, .5, .75): m(9, 81 if u == .5 else 80, t + u * q, .08, 58 if u == .5 else 38)
        m(9, 39, t + q * .5, .08, 46)
        for p in a[1:]: m(0, p, t + q * .5, q * .32, 60); m(12, p, t + q * .5, q * .3, 58)
        i += 1
    if mel_:
        t, k = t0, 0
        while t < fim:
            p, d = SANF[k % len(SANF)]; m(0, p, t, d * q * .92, 108); m(0, p - 5 if p - 5 in (57, 59, 62, 64, 66, 67, 69, 71) else p - 12, t, d * q * .9, 70); t += d * q; k += 1
# 1. gancho: piseiro no talo; o pastor brota e a música morre
pe = w("G1", "pecado"); g2 = T["G2"] - .1; pal = pe - .08
piseiro(0, 0, pal); golpe(pe + .08, [38, 50, 56, 59], 84, .3); [n(14, p, pe + .34 + i * .15, .13, 74) for i, p in enumerate((57, 56, 55))]
# três músicas respondem: cada rádio entra com um instrumento
mu, bi, e, de, ds, a1 = w("G2", "músicas"), w("G2", "Bíblia"), w("G2", "E") - .08, w("G2", "Deus"), w("G2", "desligar"), T["A1"] - .1
q = (mu - g2) / 2; mel(g2, q, [(67, .5), (71, .5), (74, 1)], [(12, 0, 100), (5, 12, 50)], mu); q = max(.12, (bi - mu) / 2); mel(mu, q, [(69, .5), (72, .5), (76, 1)], [(7, 0, 92), (1, 0, 80)], bi); q = (e - bi) / 5
mel(bi, q, [(71, .5), (74, .5), (79, 1), (78, .5), (74, .5), (79, 2)], [(0, 0, 100), (5, 0, 60)], e); [n(15, p, bi, e - bi, 66) for p in (62, 67, 71)]; oompah(bi, q, [G_, D7], 2, e, 74, 11, 50)
q = (de - e) / 5; [golpe(e + i * q * 2, [38 + i, 50 + i, 57 + i], 62 + 8 * i, .2) for i in range(3)]; mel(e, q, [(62, .5), (0, .5), (65, .5), (0, .5), (68, .5), (69, .5), (0, .5), (70, .5)], [(1, 0, 94), (14, -12, 80)], de); rulo(de, ds, 38, 44, 104); gliss(de, (74, 77, 80, 83), .05, 60, 11, .3); golpe(ds + .02, [38, 50, 53, 56], 110, .35)
# 2. música de casal: violão e valsa
a2, am, ej, um, bj, dx, dl, b1 = T["A2"] - .08, w("A2", "amor"), w("A2", "E") - .08, w("A2", "um", 2), w("A2", "beijo"), w("A3", "Deus") - .06, w("A3", "deixou"), T["B1"] - .1
def valsa(t0, fim, ac, q, v=66):
    i = 0
    while t0 + i * q < fim - .06:
        a = ac[(i // 3) % len(ac)]; t = t0 + i * q
        if i % 3 == 0: n(12, a[0] + (12 if a[0] < 40 else 0), t, q * 2, v + 18)
        else: [n(12, p, t + k * .012, q * .8, v) for k, p in enumerate(a[1:])]
        i += 1
RO = [(76, 2), (77, 1), (79, 1.5), (76, .5), (72, 1), (74, 2), (76, 1), (77, 1.5), (74, .5), (71, 1), (72, 1.5), (74, .5), (76, 1), (81, 2), (79, 1)]
q = (ej - a1) / 18; valsa(a1, ej, [C, G_, [41, 57, 60, 65], [43, 59, 62, 65], Am, [41, 57, 60, 65]], q); mel(a1, q, RO, [(2, 0, 84), (14, 0, 56), (12, 0, 74)], ej, 1.02); cama(a1, ej, [C[1:], G_[1:], [57, 60, 65], [59, 62, 65], Am[1:], [57, 60, 65]], 42)
cama(ej, bj, [[53, 57, 60, 65], [55, 59, 62, 65]], 58); mel(ej, (bj - ej) / 4, [(77, 1), (79, 1), (81, 1), (83, 1)], [(2, 0, 80), (12, 0, 80)], bj); rulo(um - .1, bj, 43, 30, 76)
gliss(bj, CEU, .04, 90); golpe(bj, [48, 60, 64, 67], 70, .35); n(9, 81, bj, .4, 50); [n(1, p, bj + .34 + i * .07, .08, 90) for i, p in enumerate((60, 58))]
cama(dx, b1, [[48, 60, 64, 67, 72]], 72, 15); gliss(dx, CEU, .05, 80); mel(dl, (b1 - dl) / 2.5, [(79, .5), (84, 2)], [(2, 0, 84), (5, 0, 60)], b1)
# 3. a banda da Babilônia (escala oriental própria): cresce até todo mundo cair
b2, td, aj, b3, eb, pf, q1 = T["B2"] - .08, w("B2", "todo") - .08, w("B2", "ajoelhava") - .06, T["B3"] - .08, w("B3", "E") - .08, w("B3", "pé") - .02, T["Q1"] - .08
BAB = [(74, .5), (75, .25), (74, .25), (72, .5), (74, .5), (78, .5), (75, .5), (74, 1), (79, .5), (78, .25), (79, .25), (78, .5), (75, .5), (74, .5), (72, .5), (74, 1)]
def babel(t0, fim, q, v=1.0, forte=False):
    i = 0
    while t0 + i * q / 2 < fim - .04:
        t = t0 + i * q / 2; r = i % 8
        if r in (0, 3): n(9, 41, t, .1, 104 * v); n(13, 38, t, .3, 82 * v)
        if r in (2, 4, 6): n(9, 45, t, .1, 76 * v)
        if r % 2: n(9, 54, t, .08, 56 * v)
        if r in (0, 4): n(11, 38, t, q * .8, 88 * v)
        i += 1
    t = t0
    while t < fim - .05: t = mel(t, q, BAB, [(7, 0, 100 * v), (14, 0, 60 * v)] + ([(8, 0, 88 * v), (8, -12, 78 * v)] if forte else []), fim)
q = .36; gliss(b1, (62, 63, 66, 67, 69, 70, 72, 74), .03, 84); babel(b1, b2, (b2 - b1) / 6); n(9, 49, b1, .8, 62); [n(2, p, b1, b2 - b1, 46) for p in (50, 57)]
[n(8, p, b2, .5, 96) for p in (62, 66, 69)]; babel(b2, aj, (aj - b2) / 10, 1.05, True); [n(2, p, b2, aj - b2, 54) for p in (38, 50, 57)]; rulo(aj - .7, aj, 38, 40, 104)
golpe(aj + .2, [38, 50, 54, 57, 63], 112, .7); n(9, 49, aj + .2, 1.2, 84); [n(2, p, aj + .3, b3 - aj - .3, 44) for p in (38, 50, 57)]; mel(aj + .62, (b3 - aj - .62) / 2, [(75, .5), (74, .5), (72, .25), (74, .75)], [(7, 0, 66)], b3)
babel(b3, eb, (eb - b3) / 6, .72); [n(2, p, b3, eb - b3, 44) for p in (38, 50, 57)]; rulo(eb, pf, 38, 34, 96); [n(2, p, eb, pf - eb, 60) for p in (45, 57, 61, 64)]
golpe(pf, [38, 50, 57, 62, 66], 108, .55); [n(8, p, pf, .5, 104) for p in (62, 66, 69, 74)]; n(9, 49, pf, 1.0, 80)
# 4. pausa do EU QUERO: leve
c1 = T["C1"] - .08; q = (c1 - q1) / 16; prog = [F, C, DM, Bb]
for i in range(16):
    a = prog[(i // 4) % 4]; t = q1 + i * q
    if i % 2 == 0: n(1, a[0], t, q * .8, 82); n(12, a[0], t, q, 68)
    for k, p in enumerate(a[1:]): n(12, p, t + q / 2 + k * .012, q * .45, 60)
    n(9, 54, t + q / 2, .1, 44)
    if i % 2: n(9, 39, t, .1, 40)
mel(q1, q, [(81, .5), (79, .5), (77, 1), (72, .5), (74, .5), (77, 1), (76, .5), (77, .5), (79, 1), (76, 1), (72, 1), (77, .5), (79, .5), (81, 1), (82, .5), (81, .5), (77, 1), (74, .5), (77, .5), (82, 1), (81, 1), (79, 1), (76, 1)], [(5, 0, 70), (4, 0, 86)], c1 - .05)
# 5. a terceira: suspense e corte
dg, d3, c2, nn, er = w("C1", "Deus"), w("C1", "desligar"), T["C2"] - .1, w("C2", "não"), w("C2", "Era", 2) - .08; q = (dg - c1) / 6
mel(c1, q, [(50, .5), (0, .5), (53, .5), (0, .5), (57, .5), (56, .5), (57, .5), (0, .5), (61, 1), (62, .5)], [(1, 0, 98), (14, 0, 84), (6, -12, 80)], dg); rulo(dg, d3, 38, 40, 104); [n(2, p, dg, d3 - dg, 62) for p in (50, 57, 61, 64)]; golpe(d3 + .02, [38, 50, 53, 56], 108, .35)
# três estilos do mundo, um golpe pra cada: sanfona dupla, tambor, guitarra; e o X corta
for i, t in enumerate((c2, nn + .01, nn + .21)):
    if i == 0: [n(0, p, t + k * .11, .1, 100) for k, p in enumerate((71, 74, 79))]; [n(0, p, t + k * .11, .1, 88) for k, p in enumerate((67, 71, 74))]
    if i == 1: [n(9, p, t + k * .085, .1, 104) for k, p in enumerate((36, 63))]
    if i == 2: [n(10, p, t, .17, 100) for p in (40, 47, 52)]
golpe(nn + .43, [40, 52], 70, .2); mel(nn + .62, (er - nn - .62) / 3, [(62, 1), (64, 1), (66, 1)], [(1, 0, 84), (4, 0, 70)], er)
# era louvor: coral, metais e harpa; Deus manda parar e acaba tudo de uma vez
ti, br, c4 = w("C3", "tira") - .06, w("C3", "barulho"), T["C4"] - .08
def louvor(t0, fim, v=1.0, ac=(C, [43, 59, 62, 67], Am, [41, 57, 60, 65])):
    q = .42; i = 0
    while t0 + i * q < fim - .05:
        a = ac[(i // 2) % 4]; t = t0 + i * q; d = min(q * 1.02, fim - t)
        for p in a[1:]: n(15, p, t, d, 92 * v); n(15, p + 12, t, d, 70 * v); n(2, p, t, d, 60 * v); n(12, p, t, d, 50 * v)
        n(11, a[0] if a[0] < 45 else a[0] - 12, t, d * .9, 84 * v); n(9, 39, t + (q / 2 if i % 2 else 0), .1, 66 * v); n(9, 54, t + q / 2, .1, 60 * v); n(9, 36, t, .1, 84 * v); i += 1
    mel(t0, q, [(79, 1), (76, .5), (79, .5), (83, 1), (79, 1), (84, 1), (83, .5), (81, .5), (81, 1), (77, 1)] * 2, [(3, 0, 88 * v), (8, -12, 62 * v)], fim)
louvor(er, ti); golpe(br + .05, [33, 38, 45], 100, .9); [n(2, p, ti + .5, c4 - ti - .55, 38) for p in (38, 45)]; gliss(br, (74, 70, 65, 62, 57, 53), .05, 80, 3, .15); [n(1, p, br + .42 + i * .09, .08, 70 - 6 * i) for i, p in enumerate((50, 47, 43, 40))]
ef, ps, d1 = w("C4", "e") - .06, w("C4", "pisavam"), T["D1"] - .08; louvor(c4, ef, .72); [n(2, p, ef, d1 - ef, 66) for p in (38, 50, 53, 57)]; [n(2, p, ef + i * .14, .1, 74 + 4 * i) for i in range(max(1, int((ps - ef) / .14))) for p in (38, 62)]; golpe(ps + .03, [38, 50, 53, 56, 62], 112, .7); mel(ps + .5, .18, [(57, 1), (56, 1), (53, 1.5)], [(7, 0, 76), (6, -24, 80)], d1)
# 6. a resposta
d2, ri, rc, dp, dd = T["D2"] - .08, w("D2", "ritmo"), w("D2", "Reclamou", 2) - .08, w("D2", "depois"), T["D3"] - .08
mel(d1, (d2 - d1) / 4, [(62, .5), (0, .5), (65, .5), (64, .5), (69, 2)], [(1, 0, 92), (4, 0, 84)], d2); [n(2, p, d1, d2 - d1, 40) for p in (50, 57)]
cama(d2, ri, [[46, 58, 62, 65], [48, 60, 64, 67]], 58); mel(d2, (ri - d2) / 4, [(70, 1), (74, 1), (77, .5), (79, .5), (76, 1)], [(4, 0, 90)], ri); gliss(ri, (65, 69, 72, 77, 81, 84), .045, 88); [n(15, p, ri, rc - ri, 74) for p in (53, 60, 65, 69)]; [n(4, p, ri, rc - ri, 74) for p in (53, 60, 65, 69)]
cama(rc, dp, [[45, 57, 61, 64], [38, 57, 62, 65]], 66); mel(rc, (dp - rc) / 5, [(69, .5), (69, .5), (73, 1), (76, 1), (74, 1), (73, 1)], [(4, 0, 90), (14, 0, 60)], dp); rulo(dp - .7, dp, 38, 34, 92); golpe(dp, [38, 50, 53, 56, 62], 106, .6); mel(dp + .4, (dd - dp - .4) / 3, [(62, 1), (61, 1), (57, 1)], [(4, 0, 72)], dd)
# a nota malandra puxa: tanguinho de clarinete e tuba
ou, dz, d4 = w("D3", "ou") - .06, w("D3", "desliga"), T["D4"] - .08; TG = [(69, .5), (70, .25), (69, .25), (67, .5), (65, .5), (64, .5), (65, .5), (62, 1), (65, .5), (69, .5), (74, 1)]
def tango(t0, fim, tr, q=.36):
    i = 0
    while t0 + i * q < fim - .05: t = t0 + i * q; [n(6, (38 if i % 4 != 3 else 45) + tr - 12, t + u * q, q * .4, 92) for u in ((0, .75) if i % 2 == 0 else (0,))]; [n(1, p + tr, t + q / 2, q * .3, 70) for p in (62, 65, 69)]; n(9, 45 if i % 2 else 41, t, .1, 60); i += 1
    mel(t0, q, TG, [(14, tr, 100), (7, tr - 12, 62)], fim)
tango(dd, ou, 0); tango(ou, dz - .06, 2); golpe(dz + .05, [38, 50, 56, 59, 62], 112, .3)
# 7. canta: o piseiro volta; o pastor vem, vira hino; e o pastor volta pro piseiro
cn, f1, cl, vo = w("D4", "canta"), T["F1"] - .08, w("F1", "quando") - .12, FIM - 1.35
piseiro(d4, d4, cl); golpe(cn, [43, 55, 59, 62, 67], 78, .3); n(9, 49, cn, 1.0, 84); ev.append((d3 + .5, 0, bytes([0xCA, 19]))); ev.append((d3 + .5, 0, bytes([0xBA, 7, 112])))
H = [[43, 55, 59, 62, 67], [48, 55, 60, 64, 67], [43, 55, 59, 62, 67], [38, 54, 57, 62, 69], [43, 55, 59, 62, 71]]; h0 = cl + .12; dh = (vo - h0) / len(H)
for i, a in enumerate(H):
    for p in a: n(10, p, h0 + i * dh, dh * .98, 84); n(15, p + (12 if p < 50 else 0), h0 + i * dh, dh * 1.0, 78)
gliss(h0, (67, 71, 74, 79, 83, 86), .045, 84); [n(5, p, h0 + .5 + i * .3, .4, 54) for i, p in enumerate((83, 86, 91))]
piseiro(FIM - 4 * Q, vo, FIM - .01, 1.08); n(9, 49, vo, .8, 80)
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
