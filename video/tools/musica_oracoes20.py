"""Trilha do curto 20: composição própria em MIDI (harpa e coro do céu que viram tuba; tema novo em ré menor), tocada com o soundfont FluidR3 GM. Não gasta crédito.
Precisa de: apt-get install fluidsynth fluid-soundfont-gm.  Uso: python3 tools/musica_oracoes20.py"""
import json, struct, subprocess, tempfile
EP = "episodios/curto-20-oracoes/audio/"
W = json.load(open(EP + "words.json")); T = {b["id"]: b["start"] for b in W["blocks"]}; FIM = W["total"]
def w(b, t, n=1): return [x["start"] for x in W["words"] if x["block"] == b and x["text"].strip(".,:!?").lower() == t.lower()][n - 1]
ev = []
def n(ch, p, t, d, v): ev.extend([(t, 1, bytes([0x90 | ch, p, min(127, int(v))])), (t + d, 0, bytes([0x80 | ch, p, 0]))])
# celesta, pizzicato, cordas, harpa, piano, glock, tuba, fagote, metais, [9 bateria], clarinete, xilofone, violão, tímpano, flauta, coro
PROG = {0: 8, 1: 45, 2: 48, 3: 46, 4: 0, 5: 9, 6: 58, 7: 70, 8: 61, 10: 71, 11: 13, 12: 24, 13: 47, 14: 73, 15: 52}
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
Gm, Bb, A7, D, Am = [43, 58, 62, 67], [46, 58, 62, 65], [45, 57, 61, 64], [38, 57, 62, 66], [45, 57, 60, 64]
TEMA = [(74, .5), (77, .5), (81, 1), (79, .5), (77, .5), (76, .5), (79, .5), (77, 1), (74, 1), (73, .5), (76, .5), (74, 1)]
def gliss(t, ps, d=.05, v=88, ch=3, dur=1.0): [n(ch, p, t + k * d, dur, v) for k, p in enumerate(ps)]
CEU = (60, 64, 67, 72, 76, 79, 84, 88)
# 1. gancho: o céu abre (harpa + coro), o presente chega e o peso cai
at, ac, ma = w("H1", "atendeu"), w("H1", "acabou"), w("H1", "mal"); h2 = T["H2"] - .08
[n(15, p, 0, ac, 70) for p in (60, 64, 67, 72)]; [n(2, p, 0, ac, 54) for p in (48, 55, 64)]; gliss(0, CEU, .06, 86)
q = at / 4; mel(.0, q, [(76, .5), (79, .5), (84, 1), (83, .5), (79, .5), (81, 1)], [(0, 0, 92), (5, 0, 40)], at); golpe(at, [48, 60, 64, 67, 72], 66, .5); gliss(at, (72, 76, 79, 84), .06, 80)
for k, p in enumerate((67, 66, 65, 64, 63, 62)): n(7, p - 12, ac - .05 + k * .055, .07, 92); n(1, p, ac - .05 + k * .055, .07, 86)
golpe(ma + .08, [38, 50, 53, 56], 112, .4); n(6, 26, ma + .08, .5, 116); n(11, 74, ma + .32, .08, 60)
# ... e a terceira você já fez: pé ante pé
a1 = T["A1"] - .1; vo, fz = w("H2", "você"), w("H2", "fez"); q = (vo - h2) / 5
mel(h2, q, [(50, .5), (0, .5), (53, .5), (0, .5), (57, .5), (56, .5), (57, .5), (0, .5), (61, 1)], [(1, 0, 96), (7, -12, 84)], vo); golpe(vo, [38, 50, 57, 62], 78, .25); rulo(vo + .1, fz - .02, 50, 40, 88); golpe(fz, [38, 50, 58, 61, 64], 96, .5)
# 2. me dá mais um: a ovelha gulosa
a2, me, mo, d1 = T["A2"] - .1, w("A2", "me") - .1, w("A2", "morro"), w("A2", "Deus") - .1; q = (a2 - a1) / 8
mel(a1, q, TEMA, [(0, 0, 100), (1, -12, 92)], a2); oompah(a1, q, [DM, A7], 4, a2, 72, 1, 46)
q = (me - a2) / 4; mel(a2, q, [(62, .5), (0, .5), (65, .5), (0, .5), (64, .5), (63, .5), (62, 1)], [(7, -12, 92), (1, 0, 84)], me)
t, k = me, 0
while t < mo - .03: [n(2, p, t, .08, 52 + 3 * k) for p in (50, 57, 62, 65)]; t += .085; k += 1
mel(me, (mo - me) / 6, [(69, 1), (70, 1), (69, 1), (72, 1), (73, 1), (74, 1)], [(10, 0, 84)], mo); golpe(mo, [38, 50, 56, 59, 65], 106, .5)
de, a3 = w("A2", "deu"), T["A3"] - .08; gliss(d1, (57, 60, 62, 65, 69, 72), .045, 76); golpe(de, [41, 53, 57, 60, 65], 84, .4); q = (a3 - de) / 4
mel(de, q, [(77, .5), (81, .5), (84, 1), (81, .5), (84, .5), (89, 1)], [(8, -12, 72), (5, 0, 66), (0, 0, 88)], a3); oompah(de, q, [F, C], 2, a3, 66, 1, 44)
dd, fo, b1 = w("A3", "Deus") - .12, w("A3", "foi") - .2, T["B1"] - .1; q = (dd - a3) / 5
mel(a3, q, [(74, .5), (77, .5), (81, 1), (79, .5), (77, .5), (76, 1), (81, 1)], [(0, 0, 96), (1, -12, 88)], dd); oompah(a3, q, [DM, Gm], 2, dd, 68, 1, 44)
gliss(dd, (57, 62, 65, 69, 74, 77, 81), .045, 80); golpe(w("A3", "deu") + .12, [38, 50, 57, 62, 65], 76, .3)
# sepultura: só piano e cordas, com respeito
cama(fo, b1 - .06, [[50, 57, 62, 65], [46, 58, 62, 65], [45, 57, 61, 64]], 60); q = (b1 - fo) / 4.4; mel(fo, q, [(69, .7), (74, .8), (77, 1), (76, .6), (74, .5), (73, .8)], [(4, 0, 84), (14, 0, 42)], b1, 1.05)
# 3. me dá mais tempo: preguiça de manhã
b2, ia, cho, oro, gan = T["B2"] - .1, w("B2", "morrer"), w("B2", "Chorou") - .12, w("B2", "orou"), w("B2", "ganhou") - .15; q = (b2 - b1) / 6
mel(b1, q, [(72, 1.5), (69, .5), (70, 1), (67, 1), (69, .5), (65, .5), (62, 1)], [(10, 0, 82), (14, 0, 46)], b2); [n(1, a, b1 + i * q, q * .5, 72) for i, a in enumerate((41, 57, 60, 43, 58, 62))]; [n(12, a, b1 + i * q, q * .8, 62) for i, a in enumerate((53, 65, 69, 55, 67, 70))]
cama(b2, cho - .04, [[38, 50, 57, 62], [43, 50, 58, 62]], 66); mel(b2, (cho - b2) / 5, [(62, 1), (65, .5), (64, .5), (62, 1), (61, 1), (62, 1)], [(7, -12, 86), (4, -12, 60)], cho); golpe(ia + .1, [38, 50, 53, 57], 74, .4)
cama(cho, gan - .03, [[46, 58, 62, 67], [45, 57, 62, 64]], 62); mel(cho, (gan - cho) / 3, [(70, .75), (69, .25), (67, 1), (69, 1)], [(4, 0, 88), (15, 0, 50)], gan, 1.05); rulo(oro, gan, 45, 26, 74)
f15, b3 = w("B2", "ganhou") + .42, T["B3"] - .1; gliss(gan, (50, 54, 57, 62, 66, 69, 74, 78, 81, 86), .05, 88); golpe(f15, [38, 50, 57, 62, 66], 96, .5); q = (b3 - f15) / 5
mel(f15, q, [(74, .5), (74, .5), (78, 1), (81, 1), (79, .5), (78, .5), (81, 1)], [(8, 0, 88), (5, 12, 46)], b3); oompah(f15, q, [D, D, A7], 2, b3, 70, 6, 0, True)
man, que, q1 = w("B3", "Manassés"), w("B3", "Que") - .1, T["Q1"] - .08; q = (man - b3) / 7
mel(b3, q, [(74, .5), (77, .5), (76, .5), (73, .5), (74, 1), (70, .5), (74, .5), (73, .5), (70, .5), (69, 1), (68, .5), (69, .5)], [(0, 0, 92)], man); [n(1, p, b3 + i * q, q * .4, 62 + 4 * i) for i, p in enumerate((38, 45, 38, 46, 38, 44, 45))]; rulo(man - 1.0, man - .02, 38, 24, 98)
golpe(man, [38, 50, 53, 56, 62], 114, .6); mel(man + .16, (que - man - .16) / 3, [(50, 1), (53, .5), (52, .5), (50, 1)], [(6, -12, 96), (8, 0, 74)], que)
q = (q1 - que) / 10
for i in range(20): a = [38, 38, 34, 33][i // 5]; n(2, a + 12, que + i * q / 2, q * .3, 88 if i % 4 == 0 else 64); n(1, a, que + i * q / 2, q * .3, 84 if i % 4 == 0 else 62); (n(13, a + 12, que + i * q / 2, .3, 78) if i % 4 == 0 else None)
mel(que + q, q, [(62, 1.5), (61, .5), (62, 1), (65, 1), (64, 1.5), (62, .5), (61, 2)], [(8, 0, 78), (10, -12, 66)], q1 - .05)
# 4. pausa do EU QUERO: leve
c1 = T["C1"] - .08; q = (c1 - q1) / 16; prog = [F, C, DM, Bb]
for i in range(16):
    a = prog[(i // 4) % 4]; t = q1 + i * q
    if i % 2 == 0: n(1, a[0], t, q * .8, 82); n(12, a[0], t, q, 68)
    for k, p in enumerate(a[1:]): n(12, p, t + q / 2 + k * .012, q * .45, 60)
    n(9, 54, t + q / 2, .1, 44)
    if i % 2: n(9, 39, t, .1, 40)
mel(q1, q, [(72, .5), (77, .5), (81, 1), (79, .5), (77, .5), (76, 1), (72, .5), (76, .5), (79, 1), (77, 1), (74, .5), (77, .5), (81, 1), (84, 1), (82, 1), (81, .5), (79, .5), (77, 1), (74, 1), (76, 1), (79, 1)], [(5, 0, 70), (0, 0, 86)], c1 - .05)
# 5. a vida do vizinho: férias
c2, ol, c3 = T["C2"] - .08, w("C2", "Mas") - .1, T["C3"] - .08; q = (c2 - c1) / 8
for i in range(8):
    a = [F, Bb, C, F][i // 2]; t = c1 + i * q; n(1, a[0], t, q * .6, 80)
    for u in (.25, .5, .75): [n(12, p, t + u * q, q * .2, 70 if u == .5 else 56) for p in a[1:]]
    n(9, 70, t + q / 2, .08, 56); n(9, 70, t, .08, 40)
mel(c1, q, [(77, .75), (81, .25), (84, 1), (82, .5), (81, .5), (79, .5), (82, .5), (81, .75), (77, .25), (79, .5), (76, .5), (77, 2)], [(11, 0, 92), (14, 0, 66)], c2)
cama(c2, ol, [[41, 53, 60, 69], [46, 58, 62, 70], [48, 55, 64, 72]], 60, 15); cama(c2, ol, [[41, 53, 57, 60], [46, 53, 58, 62], [48, 55, 60, 64]], 62); mel(c2, (ol - c2) / 4, [(72, 1), (77, 1), (74, 1), (76, 1)], [(8, 0, 78)], ol); gliss(c2, CEU, .05, 66)
qi = w("C2", "quis") - .06; mel(ol, (qi - ol) / 5, [(62, .5), (0, .5), (65, .5), (0, .5), (69, .5), (68, .5), (69, .5), (0, .5), (73, 1)], [(1, 0, 92), (7, -12, 86)], qi); q = (c3 - qi) / 3; mel(qi, q, [(74, .5), (77, .5), (81, 1), (85, 1)], [(10, 0, 86), (11, 0, 76)], c3); golpe(w("C2", "igual"), [45, 57, 61, 67], 70, .25)
# 6. o aviso e a mão que leva
el, c4 = w("C3", "ele") - .06, T["C4"] - .1; golpe(w("C3", "avisou"), [38, 50, 57, 60, 66], 92, .7); [n(15, p, c3, el - c3, 66) for p in (50, 57, 62)]; rulo(c3, el, 38, 30, 70)
L3 = [w("C3", x) for x in ("filhos", "terra", "gado")]
t, k = el, 0
while t < c4 - .06: [n(2, p, t, .09, 58 + (k % 4 == 0) * 18) for p in (38, 50)]; n(1, 50, t, .08, 66 + (k % 4 == 0) * 16); t += .142; k += 1
for i, t in enumerate(L3): golpe(t, [38 + i, 50 + i, 56 + i, 62 + i], 92 + 6 * i, .28); gliss(t + .16, (62 + i, 65 + i, 68 + i, 71 + i, 74 + i, 77 + i), .05, 70, 11, .08)
# 7. o povo teima, Deus deixa, o rei leva
ag, c5, ab, er, d1 = w("C4", "a") - .08, T["C5"] - .1, w("C5", "deu") - .22, w("C5", "E") - .06, T["D1"] - .1; q = (ag - c4) / 4
oompah(c4, q / 1, [DM, A7], 2, ag, 80, 6, 0, True); mel(c4 + 2 * q, q, [(74, .5), (74, .5), (77, 1)], [(8, 0, 88)], ag); q = (c5 - ag) / 4
for i in range(8): golpe(ag + i * q / 2, DM if i < 4 else A7, 60 + 6 * i, q * .3); n(9, 38, ag + i * q / 2, .1, 60 + 5 * i)
cama(c5, ab, [[46, 58, 62, 65, 70]], 66, 15); gliss(c5, (58, 62, 65, 70, 74, 77), .055, 80); golpe(ab, [41, 53, 57, 60, 65], 92, .4); mel(ab, (er - ab) / 5, [(77, 1), (77, .5), (77, .5), (81, 1), (84, 2)], [(8, -12, 92), (5, 0, 60)], er)
q = (d1 - er) / 5; mel(er, q, [(62, .5), (61, .5), (60, .5), (59, .5), (58, 1), (57, 1), (50, 1)], [(6, -12, 100), (7, -12, 90), (1, 0, 80)], d1); [n(9, 36 if i % 2 == 0 else 38, er + i * q, .1, 70) for i in range(5)]
# 8. você já fez essa: o tema volta, baixinho
d2, pe, dg, d3 = T["D2"] - .08, w("D2", "e") - .08, w("D2", "Deus"), T["D3"] - .08; fe = w("D1", "fez"); [n(4, p, d1, fe - d1, 60) for p in (50, 57, 62)]; golpe(fe, [38, 50, 57, 62], 74, .3); mel(fe + .1, (d2 - fe - .1) / 2, [(74, .5), (77, .5), (76, 1)], [(4, 0, 84)], d2)
q = (pe - d2) / 6; mel(d2, q, [(81, .5), (79, .5), (77, .5), (79, .5), (81, 1), (84, .5), (82, .5), (81, 1), (79, 1)], [(0, 0, 88), (5, 0, 44)], pe); oompah(d2, q, [F, Bb, C], 2, pe, 58, 1, 40)
cama(pe, d3 - .03, [[46, 58, 62, 65], [48, 60, 64, 67], [41, 53, 60, 69]], 58, 15); gliss(pe, CEU, .06, 74); q = (d3 - dg) / 4; mel(dg, q, [(77, 1), (81, .5), (82, .5), (84, 2)], [(0, 0, 84), (14, 0, 66)], d3)
nm, pr, f1 = w("D3", "não"), w("D3", "preço"), T["F1"] - .06; mel(d3, (nm - d3) / 3, [(84, 1), (82, 1), (81, 1)], [(0, 0, 80)], nm); gliss(nm, (81, 77, 74, 70, 65, 62, 58, 53, 50), .05, 82, 1, .1); golpe(pr, [38, 50, 53, 56], 102, .5); mel(pr + .25, .16, [(57, 1), (56, 1), (55, 1)], [(7, -12, 88)], f1)
# 9. o "não" e o final
na, po, f2 = w("F1", "não"), w("F1", "porque") - .02, T["F2"] - .1; [n(15, p, f1, na - f1, 62) for p in (60, 65, 69)]; gliss(f1, (60, 65, 69, 72, 77), .06, 70); golpe(na, [41, 53, 57, 60], 86, .35)
q = (f2 - po) / 4; cama(po, f2 - .03, [[46, 58, 62, 65], [48, 60, 64, 70]], 64); mel(po, q, [(70, .5), (74, .5), (77, 1), (79, .5), (81, .5), (82, 1)], [(4, 0, 92), (3, 0, 60)], f2, 1.05)
q = (FIM - f2) / 7; mel(f2, q, [(81, .5), (77, .5), (84, 1), (82, .5), (81, .5), (79, 1), (77, .5), (79, .5), (81, 1), (79, .5), (83, .5)], [(0, 0, 98), (1, -12, 90), (5, 0, 46)], FIM - .04); oompah(f2, q, [F, Bb, C, G], 2, FIM - .04, 70, 1, 46)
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
