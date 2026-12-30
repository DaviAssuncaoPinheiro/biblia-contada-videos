"""Trilha do ep. 44: composição própria em MIDI (fá maior; menor nas viradas), tocada com o soundfont FluidR3 GM.
Um tema só ("o nome"): celesta sozinha no gancho, escondida nos itens, cheia nas cordas quando a mão abre e o nome é VOCÊ. Não gasta crédito.
Precisa de: apt-get install fluidsynth fluid-soundfont-gm.  Uso: python3 tools/musica_ep44.py"""
import json, random, struct, subprocess, tempfile
EP = "episodios/44-tatuagem/audio/"
W = json.load(open(EP + "words.json")); b = {x["id"]: x["start"] for x in W["blocks"]}; FIM = W["total"]
def w(bl, t, n=1): return [x["start"] for x in W["words"] if x["block"] == bl and x["text"].strip(".,:!?…").lower() == t.lower()][n - 1]
random.seed(44); ev = []
def n(ch, p, t, d, v):
    if t >= FIM - .02 or d <= 0: return
    v = max(1, min(127, int(v + random.uniform(-4, 4)))); t = max(0, t + (random.uniform(-.004, .004) if ch != 9 else 0)); ev.extend([(t, 1, bytes([0x90 | ch, int(p), v])), (min(FIM, t + d), 0, bytes([0x80 | ch, int(p), 0]))])
def cc(ch, c, v, t=0): ev.append((max(0, t), 0, bytes([0xB0 | ch, c, max(0, min(127, int(v)))])))
# 0 contrabaixo pizz 1 cordas 2 coro 3 clarinete 4 trompas 5 taiko 6 harpa 7 oboé 8 pizzicato 9 bateria 10 tímpano 11 tremolo 12 celesta 13 violão nylon 14 órgão 15 flauta
PROG = {0: 45, 1: 48, 2: 52, 3: 71, 4: 60, 5: 116, 6: 46, 7: 68, 8: 45, 10: 47, 11: 44, 12: 8, 13: 24, 14: 19, 15: 73}
for c, p in PROG.items(): ev.append((0, 0, bytes([0xC0 | c, p]))); cc(c, 91, 74); cc(c, 7, 100); cc(c, 11, 112)
cc(9, 91, 60)
SOL = 41; MA, ME = [0, 2, 4, 5, 7, 9, 11], [0, 2, 3, 5, 7, 8, 10]
def g(o, i, m=MA): return SOL + 12 * (o + i // 7) + m[i % 7]
def tri(o, i, m=MA, q=3): return [g(o, i + 2 * k, m) for k in range(q)]
def ac(ch, ps, t, d, v): [n(ch, p, t, d, v) for p in ps]
def cresc(ch, ps, t0, t1, v0, v1):
    ac(ch, ps, t0, t1 - t0, 94)
    for k in range(13): cc(ch, 11, v0 + (v1 - v0) * (k / 12) ** 1.5, t0 + (t1 - t0) * k / 12)
    cc(ch, 11, 112, t1 + .01)
def golpe(t, f=1.0): n(5, 36, t, 1.1, 116 * f); n(10, 43, t, 1.3, 108 * f); n(9, 35, t, .3, 110 * f); ac(0, [31, 43], t, .8, 100 * f); f > .9 and n(9, 49, t, 1.4, 66)
def grade(t0, t1, q):  # ajusta o tempo para fechar em compassos de 2
    k = max(2, 2 * round((t1 - t0) / q / 2)); return k, (t1 - t0) / k
def mel(ch, L, t, q, v, fim=9e9, o=2, m=MA, leg=.96):
    for i, d in L:
        if t >= fim - .05: break
        if i is not None: n(ch, g(o, i, m), t, min(d * q * leg, fim - t), v)
        t += d * q
TEMA = [(4, 1), (5, .5), (4, .5), (2, 1), (1, .5), (2, .5), (0, 2), (4, 1), (5, .5), (4, .5), (7, 1), (6, .5), (5, .5), (4, 2)]
def pizz(t0, t1, ac_, q=.3, v=78, m=MA, perc=True, tema=None, ch=8, tv=92, passo=4):
    """passinho brincalhão: baixo no tempo, acorde curto no contratempo"""
    k, q = grade(t0, t1, q)
    for i in range(k):
        c = ac_[(i // passo) % len(ac_)]; t = t0 + i * q; n(0, g(0, c if i % 4 < 2 else c + 4, m) if i % 2 == 0 else 0 or g(0, c, m), t, q * .5, v + 8 if i % 2 == 0 else 1)
        if i % 2: ac(8, tri(1, c, m), t, q * .4, v - 8)
        if perc: n(9, 42, t, .08, 40 if i % 2 else 26); i % 4 == 2 and n(9, 37, t, .1, 40)
    if tema: mel(ch, tema * 4, t0, q, tv, t1, 2, m)
def pad(t0, t1, ac_, q=.5, v=66, m=MA, harpa=True, tema=None, ch=7, tv=88, coro=0, passo=4, viol=False):
    """cama de cordas com arpejo de harpa ou violão"""
    k, q = grade(t0, t1, q)
    for i in range(0, k, passo): c = ac_[(i // passo) % len(ac_)]; d = min(passo, k - i) * q; ac(1, [g(0, c, m)] + tri(1, c, m), t0 + i * q, d * 1.02, v); coro and ac(2, tri(2, c, m), t0 + i * q, d, coro)
    if harpa:
        for i in range(2 * k): c = ac_[(i // (2 * passo)) % len(ac_)]; n(13 if viol else 6, g(1, c + [0, 2, 4, 7, 4, 2, 4, 2][i % 8], m), t0 + i * q / 2, q * 1.4, v + 6 - (i % 2) * 8)
    if tema: mel(ch, tema * 3, t0, q, tv, t1, 2, m)
def tensao(t0, t1, i=0, q=.28, v=74, m=ME, sobe=0):
    k, q = grade(t0, t1, q); ac(11, tri(1, i, m), t0, t1 - t0, v - 12)
    for j in range(k): n(8, g(0, i, m) + int(sobe * j / k), t0 + j * q, q * .5, v + (10 if j % 4 == 0 else 0)); j % 4 == 0 and n(5, 36, t0 + j * q, .4, v - 6)
def marcha(t0, t1, ac_, q=.34, v=80, m=ME, tema=None, ch=7, tv=90):
    k, q = grade(t0, t1, q)
    for i in range(k): c = ac_[(i // 4) % len(ac_)]; t = t0 + i * q; n(0, g(0, c if i % 2 == 0 else c + 4, m), t, q * .7, v); ac(8, tri(1, c, m), t + q / 2, q * .3, v - 14); n(5, 36 if i % 4 == 0 else 43, t, .3, v - (4 if i % 4 == 0 else 24)); n(9, 54, t + q / 2, .1, 36)
    if tema: mel(ch, tema * 4, t0, q, tv, t1, 2, m)
def groove(t0, t1, ac_, q=.27, v=76):
    k, q = grade(t0, t1, q)
    for i in range(k):
        c = ac_[(i // 8) % len(ac_)]; t = t0 + i * q
        if i % 8 in (0, 3, 6): n(0, g(0, c + (4 if i % 8 == 6 else 0)), t, q * .9, v + 10)
        n(9, 42, t, .08, 44 if i % 2 else 30); i % 8 == 0 and n(9, 36, t, .1, 70); i % 8 == 4 and n(9, 39, t, .1, 56)
        if i % 2: ac(13, tri(1, c), t, q * .7, v - 14)
        n(12, g(2, c + [0, 4, 2, 7, 4, 2, 9, 7][i % 8]), t, q * 1.3, v - 12)
    for i in range(0, k, 8): ac(1, tri(1, ac_[(i // 8) % len(ac_)]), t0 + i * q, 8 * q, 52)
def brilho(t, v=80): [n(12, g(3, i), t + j * .055, .7, v - j * 3) for j, i in enumerate((0, 2, 4, 7, 9))]
def sobe(t0, t1, ch=6, m=MA, v=70): [n(ch, g(1, i, m), t0 + i * (t1 - t0) / 12, .3, v + 2 * i) for i in range(12)]
# ================= gancho =================
NOME = [(2, 1.5), (4, .5), (7, 1), (6, 1), (4, 1.5), (2, .5), (1, 2), (2, 1.5), (4, .5), (7, 1), (9, 1), (8, 1), (7, 3)]
ANDA = [(0, .5), (2, .5), (4, 1), (3, .5), (2, .5), (1, 1), (0, .5), (1, .5), (2, 1), (4, 2)]
FOFOCA = [(4, .5), (None, .5), (4, .5), (3, .5), (2, 1), (0, 1), (1, .5), (None, .5), (1, .5), (2, .5), (3, 1), (4, 1)]
pec, um, sol, vin = w("H1", "pecado"), w("H1", "Tem"), w("H1", "Um", 2), w("H1", "vinte")
pizz(0, pec - .03, [0, 4], .24, 82, ME, tema=[(0, .5), (2, .5), (4, 1)], ch=3, tv=94); golpe(pec, .8); pizz(um, sol - .06, [0, 3], .34, 72, ME, tema=[(4, .5), (3, .5), (2, .5), (0, .5)], ch=3, tv=84); golpe(sol, .75); ac(11, tri(1, 0, ME), sol + .1, vin - sol - .15, 58); golpe(vin, .6); ac(1, tri(1, 4, ME), vin, b["H2"] - vin - .05, 54)
h2, conf, esq, h3, e3, jus, h4, nm, vc = b["H2"], w("H2", "conferindo"), w("H2", "Esquece"), b["H3"], w("H3", "E"), w("H3", "justo"), b["H4"], w("H4", "É"), w("H4", "E", 2)
pad(h2, conf - .05, [0, 3], .46, 62, coro=62, tema=[(4, 1), (7, 1), (9, 2)], ch=15, tv=84); marcha(conf, esq - .06, [0, 4], .3, 72, ME); golpe(esq, 1.05)
pizz(h3, e3 - .06, [0, 3, 4, 0], .36, 72, tema=ANDA, ch=3, tv=86); tensao(e3, jus - .05, 0, .29, 70, ME); golpe(jus, .75); marcha(jus + .2, h4 - .1, [0, 3], .36, 70, ME, FOFOCA, 3, 86)
pad(h4, nm - .05, [5, 3], .5, 56, harpa=True, coro=52); ac(1, tri(1, 4) + [g(2, 4)], nm, b["I1a"] - nm - .1, 50); mel(12, NOME, nm, .46, 96, b["I1a"] - .1, 2)
# ================= 1 a linha de cima =================
i1, i1b, naof, ta, i1c, v27, nap, barb, i1d, sen, i1e, gri, pul, c1 = b["I1a"], b["I1b"], w("I1b", "não"), w("I1b", "Tá"), b["I1c"], w("I1c", "Vinte"), w("I1c", "não"), w("I1c", "barba"), b["I1d"], w("I1d", "sentado"), b["I1e"], w("I1e", "Uma"), w("I1e", "A"), b["C1"]
golpe(i1 + .1, .85); pizz(i1 + .2, i1b - .06, [0, 4], .33, 76, ME, tema=FOFOCA, ch=3, tv=88)
marcha(i1b, naof - .05, [0, 5], .4, 66, ME); ac(1, tri(1, 0, ME), naof, ta - naof - .05, 66); ac(11, tri(1, 0, ME), naof, ta - naof - .05, 60); golpe(ta + .1, .6); ac(1, tri(1, 4, ME), ta + .15, i1c - ta - .2, 56)
pizz(i1c, v27 - .05, [0, 1, 2, 3], .3, 74, ME, passo=2); tensao(v27, nap - .05, 4, .23, 76, ME, 3); golpe(nap, .8); tensao(nap + .15, barb - .03, 0, .2, 74, ME, 4); golpe(barb, .9); n(3, g(2, 4), barb + .35, .14, 86); n(3, g(2, 0), barb + .5, .4, 86)
pizz(i1d, sen - .08, [0, 3, 4, 0], .3, 80, tema=FOFOCA, ch=3, tv=94); golpe(sen, .5); pizz(sen + .15, i1e - .06, [0, 3, 0, 4], .32, 78, tema=TEMA, ch=15, tv=92)
ac(1, tri(1, 0), i1e, gri - i1e - .05, 54); marcha(gri, pul - .05, [0, 1], .24, 84, ME); pizz(pul, c1 - .12, [3, 4, 0], .3, 74, tema=[(7, .5), (6, .5), (4, .5), (2, .5), (0, 2)], ch=15, tv=92)
# ================= CTA =================
groove(c1, b["I2a"] - .06, [0, 5, 3, 4], .25, 78)
# ================= 2 o desespero =================
i2, i2b, nc, dm, i2c, cha, i2d, fer, ngm, i2e, d1, i2f, i2g, luto, med, out, flor, i3 = b["I2a"], b["I2b"], w("I2b", "não"), w("I2b", "por"), b["I2c"], w("I2c", "pra"), b["I2d"], w("I2d", "Se"), w("I2d", "E"), b["I2e"], b["D1"], b["I2f"], b["I2g"], w("I2g", "De"), w("I2g", "de", 2), w("I2g", "de", 3), w("I2g", "Não"), b["I3a"]
LAM = [(4, 1.5), (3, .5), (2, 1), (1, 1), (2, 1.5), (1, .5), (0, 2), (4, 1), (5, 1), (4, 1), (2, 1), (1, 3)]
golpe(i2 + .1, .85); marcha(i2 + .2, i2b - .06, [0, 5], .4, 74, ME, LAM, 7, 88); pizz(i2b, nc - .05, [0, 3], .4, 66, ME); marcha(nc, dm - .05, [0, 3], .36, 74, ME); pad(dm, i2c - .08, [5, 0, 4], .5, 58, ME, tema=LAM, ch=7, tv=82)
marcha(i2c, cha - .05, [0, 5, 3, 4], .42, 70, ME, LAM, 7, 90); marcha(cha, i2d - .06, [0, 3], .3, 80, ME, [(4, .5), (3, .5), (4, .5), (3, .5)], 3, 88)
marcha(i2d, fer - .05, [0, 5, 3, 4], .27, 88, ME, LAM, 4, 92); cresc(11, tri(1, 4, ME), i2d + 1.2, fer - .05, 40, 108); golpe(fer, .85); ac(11, tri(1, 0, ME), fer + .1, ngm - fer - .15, 60); [n(8, g(1, i, ME), ngm + .5 + k * .42, .15, 60 - 8 * k) for k, i in enumerate((4, 2, 0))]
pad(i2e, d1 - .06, [5, 3, 4], .5, 56, tema=[(2, 1), (4, 1), (5, 2), (4, 1), (2, 1)], ch=15, tv=80); golpe(d1, .5); pad(d1, i2f - .05, [0, 3], .5, 82, coro=80, tema=[(4, 1), (7, 3)], ch=4, tv=98)
pad(i2f, i2g - .06, [0, 5, 3, 4], .46, 62, viol=True, tema=NOME, ch=7, tv=90); pad(i2g, luto - .05, [3, 4], .5, 56, viol=True)
for t, i in ((luto, 5), (med, 3), (out, 4)): golpe(t, .5); ac(1, tri(1, i, ME), t, .85, 66)
pizz(flor, i3 - .1, [0, 3, 4, 0], .3, 74, tema=TEMA, ch=12, tv=92)
# ================= 3 caim =================
i3b, ddd, pos, i3c, le, era, mat, i3d, ol, fal, nes, i3e, cau, i3f, dez, ame, i3g, i4 = b["I3b"], w("I3b", "E"), w("I3b", "sinal"), b["I3c"], w("I3c", "Lê"), w("I3c", "era", 2), w("I3c", "ninguém"), b["I3d"], w("I3d", "Deus"), w("I3d", "e"), w("I3d", "nesse"), b["I3e"], w("I3e", "por"), b["I3f"], w("I3f", "dez"), w("I3f", "Ame"), b["I3g"], b["I4a"]
golpe(i3 + .1, .9); marcha(i3 + .2, i3b - .06, [0, 0], .42, 78, ME, [(0, 1), (1, .5), (0, .5), (4, 2)], 4, 88); marcha(i3b, ddd - .05, [0, 5], .4, 72, ME, LAM, 7, 86); cresc(2, tri(1, 0) + tri(2, 0), ddd, pos + .05, 30, 104); golpe(pos + .05, .7); pad(pos + .1, i3c - .08, [0, 5], .5, 62, ME, coro=60)
pizz(i3c, le - .06, [0, 3, 4, 0], .34, 72, ME, tema=FOFOCA, ch=3, tv=84); n(12, g(2, 4), le, .5, 84); n(12, g(2, 7), le + .25, .8, 84); tensao(era, mat - .02, 0, .2, 80, ME, 4); golpe(w("I3c", "matar"), 1); ac(4, tri(1, 0), w("I3c", "matar") + .1, i3d - w("I3c", "matar") - .15, 74)
pad(i3d, ol - .05, [0, 3], .44, 84, coro=66, tema=[(4, 1), (7, 2)], ch=4, tv=100, passo=2); pad(ol, nes - .1, [5, 3, 0, 4], .5, 60, viol=True, tema=NOME, ch=7, tv=88); golpe(nes, .8); pad(nes + .1, i3e - .08, [3, 4, 0], .42, 86, coro=72, tema=[(4, 1), (5, .5), (6, .5), (7, 3)], ch=4, tv=104, passo=2)
pad(i3e, cau - .04, [0, 5, 3], .5, 54, viol=True, tema=ANDA, ch=15, tv=80); pad(cau, i3f - .05, [5, 1], .5, 52, ME, tema=[(4, 1), (3, 1), (2, 2)], ch=7, tv=84)
pizz(i3f, dez - .04, [0, 3, 0, 4], .32, 70, tema=ANDA, ch=12, tv=84); sobe(dez, ame - .15, 8, MA, 62); cresc(11, tri(1, 4), dez, ame - .05, 40, 96); pad(ame, i3g - .08, [0, 5, 3, 4], .42, 78, coro=54, tema=NOME, ch=7, tv=100)
ac(8, tri(1, 0), i3g, .2, 76); ac(8, tri(1, 4), w("I3g", "ninguém"), .2, 76); n(3, g(2, 4), w("I3g", "grupo") + .5, .14, 84); n(3, g(2, 0), w("I3g", "grupo") + .65, .4, 84)
# ================= 4 na mão de deus =================
aq, i4b, dois, ac_b, ejo, drg, i4c, pv, fl, dq, i4d, d2, eu2, pal, i4e = w("I4a", "A"), b["I4b"], w("I4b", "Dois"), w("I4b", "acabou"), w("I4b", "E"), w("I4b", "dragão"), b["I4c"], w("I4c", "O"), w("I4c", "e", 2), w("I4c", "Deus"), b["I4d"], b["D2"], w("D2", "Eu", 2), w("D2", "palma"), b["I4e"]
golpe(i4 + .1, .6); pad(i4 + .2, i4b - .08, [5, 3], .5, 58, coro=50); mel(12, NOME, aq, .36, 88, i4b - .1)
pad(i4b, dois - .05, [0, 5, 3, 4], .36, 58, viol=True, tema=TEMA, ch=15, tv=90); pizz(dois, ac_b - .05, [5, 5], .34, 60, ME); golpe(ac_b, .6); ac(8, tri(1, 0, ME), ac_b + .5, .3, 70)
tensao(ejo, drg - .03, 0, .2, 78, ME, 5); golpe(drg, .7); pizz(drg + .12, i4c - .08, [0, 1], .19, 82, ME, tema=[(4, .5), (5, .5), (4, .5), (3, .5), (0, 1)], ch=3, tv=94)
pad(i4c, pv - .05, [5, 3], .5, 52, viol=True); pad(pv, fl - .05, [5, 3, 4], .55, 54, ME, viol=True, tema=LAM, ch=7, tv=86); ac(1, tri(0, 5, ME) + tri(1, 5, ME), fl, i4d - fl - .1, 56); n(7, g(2, 2, ME), dq, 1.2, 74)
cresc(1, tri(1, 3) + tri(2, 3), i4d, d2, 40, 104); cresc(2, tri(2, 3), i4d, d2, 30, 98); pad(d2, eu2 - .06, [0, 3], .5, 74, coro=70, tema=[(4, 1), (7, 1), (6, 1), (4, 2)], ch=15, tv=90, passo=2)
cresc(11, tri(1, 4) + [g(2, 4)], eu2, pal + 1.05, 44, 108); sobe(eu2, pal, 6, MA, 60); [n(12, g(2, [2, 4, 7, 9][k]), pal + .1 + k * .25, .9, 94) for k in range(4)]
CL = pal + 1.05; golpe(CL, 1.05); i4f, grv, nc2, i4g, abr, j1, i4h, pre, i4i, tan, o1 = b["I4f"], w("I4f", "Gravou"), w("I4f", "E"), b["I4g"], w("I4g", "abre"), b["J1"], b["I4h"], w("I4h", "De"), b["I4i"], w("I4i", "Tá"), b["O1"]
pad(CL, i4f - .06, [0, 5, 3, 4], .42, 88, coro=82, tema=NOME, ch=1, tv=112); mel(4, NOME, CL, .42, 92, i4f - .06, 1)
pad(i4f, grv - .05, [5, 3, 1], .5, 52, viol=True, tema=[(4, 1), (3, 1), (2, 2)], ch=7, tv=80); pad(grv, nc2 - .05, [3, 4], .42, 80, coro=60, passo=2); pizz(nc2, nc2 + .75, [4], .2, 74, ME); golpe(nc2 + .78, .6); ac(1, tri(1, 0) + tri(2, 0), nc2 + .8, i4g - nc2 - .9, 72)
pad(i4g, abr - .05, [0, 3], .5, 54, viol=True, tema=ANDA, ch=15, tv=76); cresc(1, tri(1, 4) + [g(2, 4)], abr, j1 - .05, 40, 100); pad(j1, i4h - .05, [0, 3], .46, 68, coro=74, tema=[(7, 2), (6, 1), (4, 1)], ch=15, tv=84); ac(1, tri(0, 5) + tri(1, 5), i4h, pre - i4h - .05, 56); golpe(pre + .1, .9); ac(1, tri(0, 5) + [g(2, 0)], pre + .15, i4i - pre - .25, 74); ac(2, tri(1, 5), pre + .15, i4i - pre - .25, 66)
pad(i4i, tan - .05, [3, 4, 5, 3], .46, 68, tema=NOME, ch=7, tv=96, coro=46); pad(tan, o1 - .1, [4, 0], .44, 88, tema=[(4, 1), (7, 3)], ch=4, tv=106, coro=82, passo=2)
# ================= é pecado ou não? =================
ep, o2, inf, tmb, fz, o3, se, ent, o4, cv, o5, ntt, f1, com, f2, epr, brb, fei = w("O1", "é"), b["O2"], w("O2", "inferno"), w("O2", "E"), w("O2", "fazer"), b["O3"], w("O3", "se"), w("O3", "Então"), b["O4"], w("O4", "Conversa"), b["O5"], w("O5", "não"), b["F1"], w("F1", "Com"), b["F2"], w("F2", "E"), w("F2", "barba"), w("F2", "feita")
pizz(o1, ep - .05, [0, 4], .33, 76, ME, tema=FOFOCA, ch=3, tv=88); golpe(ep, .75); ac(11, tri(1, 4, ME), ep + .1, o2 - ep - .2, 66)
pizz(o2, inf - .03, [0, 3], .33, 70, tema=ANDA, ch=3, tv=80); golpe(inf + .2, .8); pizz(tmb, fz - .03, [0, 4], .33, 70, tema=ANDA, ch=3, tv=80); golpe(fz + .15, .8)
pad(o3, se - .06, [0, 5, 3, 4], .46, 64, viol=True, tema=TEMA, ch=7, tv=88); pad(se, ent - .06, [5, 3, 1, 4], .5, 56, ME, viol=True, tema=LAM, ch=7, tv=82); pad(ent, o4 - .06, [3, 0], .4, 68)
pad(o4, cv - .05, [0, 3], .46, 60, viol=True, tema=ANDA, ch=15, tv=82); pad(cv, o5 - .06, [3, 4, 0], .4, 72, tema=[(4, 1), (5, 1), (7, 3)], ch=7, tv=94)
tensao(o5, ntt - .06, 0, .2, 80, ME, 6); golpe(ntt, .95); pizz(ntt + .15, f1 - .1, [0, 1, 0, 4], .22, 82, ME, tema=FOFOCA, ch=3, tv=96)
# ================= final =================
pad(f1, f2 - .08, [0, 5, 3, 4], .42, 88, tema=NOME, ch=1, tv=110, coro=72); mel(4, NOME, f1, .42, 88, f2 - .08, 1)
pizz(f2, epr - .05, [0, 3, 4, 0], .28, 82, tema=TEMA, ch=15, tv=100); pizz(epr, brb - .06, [0, 1, 3, 4], .28, 80, ME, tema=FOFOCA, ch=3, tv=96, passo=2); golpe(brb, .6); n(3, g(2, 4), fei + .35, .14, 90); n(3, g(2, 0), fei + .5, .4, 90)
pizz(fei + .75, FIM, [0, 4], .24, 82, ME, tema=[(4, .5), (3, .5), (2, .5), (0, .5)], ch=3, tv=94)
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
