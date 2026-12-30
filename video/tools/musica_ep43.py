"""Trilha do ep. 43: composição própria em MIDI (sol maior; menor nas viradas), tocada com o soundfont FluidR3 GM.
Um tema só ("a mão"): brincalhão em pizzicato no gancho, cheio nas cordas quando a mão levanta a ovelha. Não gasta crédito.
Precisa de: apt-get install fluidsynth fluid-soundfont-gm.  Uso: python3 tools/musica_ep43.py"""
import json, random, struct, subprocess, tempfile
EP = "episodios/43-deus-nao-aguenta-calado/audio/"
W = json.load(open(EP + "words.json")); b = {x["id"]: x["start"] for x in W["blocks"]}; FIM = W["total"]
def w(bl, t, n=1): return [x["start"] for x in W["words"] if x["block"] == bl and x["text"].strip(".,:!?…").lower() == t.lower()][n - 1]
random.seed(43); ev = []
def n(ch, p, t, d, v):
    if t >= FIM - .02 or d <= 0: return
    v = max(1, min(127, int(v + random.uniform(-4, 4)))); t = max(0, t + (random.uniform(-.004, .004) if ch != 9 else 0)); ev.extend([(t, 1, bytes([0x90 | ch, int(p), v])), (min(FIM, t + d), 0, bytes([0x80 | ch, int(p), 0]))])
def cc(ch, c, v, t=0): ev.append((max(0, t), 0, bytes([0xB0 | ch, c, max(0, min(127, int(v)))])))
# 0 contrabaixo pizz 1 cordas 2 coro 3 clarinete 4 trompas 5 taiko 6 harpa 7 oboé 8 pizzicato 9 bateria 10 tímpano 11 tremolo 12 celesta 13 violão nylon 14 órgão 15 flauta
PROG = {0: 45, 1: 48, 2: 52, 3: 71, 4: 60, 5: 116, 6: 46, 7: 68, 8: 45, 10: 47, 11: 44, 12: 8, 13: 24, 14: 19, 15: 73}
for c, p in PROG.items(): ev.append((0, 0, bytes([0xC0 | c, p]))); cc(c, 91, 74); cc(c, 7, 100); cc(c, 11, 112)
cc(9, 91, 60)
SOL = 43; MA, ME = [0, 2, 4, 5, 7, 9, 11], [0, 2, 3, 5, 7, 8, 10]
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
sp, nao = w("H1", "Pra"), w("H1", "Não"); isa = w("H1", "Tá")
pizz(0, sp - .06, [0, 0, 3, 4], .27, 82, tema=TEMA, ch=3, tv=96)
for t in (.76, 1.92, 2.97): n(10, 43, t, .4, 84)
cresc(11, tri(1, 4), sp, nao - .05, 50, 116); [n(5, 40, sp + k * .16, .2, 54 + 6 * k) for k in range(7)]
golpe(nao, 1.1); pizz(isa, b["D0"] - .1, [0, 3], .3, 74); ac(1, tri(1, 4), isa + 1.4, b["D0"] - isa - 1.4, 60)
d0, h2, h3, h4 = b["D0"], b["H2"], b["H3"], b["H4"]; golpe(d0 - .04, .8); ac(2, tri(1, 5) + tri(2, 5), d0 - .04, h2 - d0, 96); ac(1, tri(0, 5) + tri(1, 5), d0 - .04, h2 - d0, 90); ac(4, tri(1, 5), d0, h2 - d0, 80)
esq = w("H2", "Esquece"); pizz(h2, esq - .05, [0, 5, 3, 4], .3, 74, tema=[(2, 1), (4, 1), (2, 1), (0, 1)], ch=3, tv=84); golpe(esq, .7); n(8, g(2, 0), esq + .5, .2, 90)
e = w("H3", "E"); [ac(8, tri(1, i), t, .25, 92) or n(10, 43 + i, t, .4, 84) for i, t in enumerate((w("H3", "quatro"), w("H3", "coisas") + .1, w("H3", "cansam") - .1, w("H3", "Deus") - .1))]
ac(1, tri(1, 0), h3, e - h3, 52); pizz(e, h4 - .06, [5, 5, 3, 4], .26, 74, ME, tema=[(0, .5), (None, .5), (2, .5), (None, .5), (4, .5), (3, .5), (2, .5), (1, .5)], ch=3, tv=86)
pad(h4, b["I1"] - .08, [5, 3, 4], .5, 70, tema=[(4, 1), (2, 1), (4, 1.5), (7, 2.5)], ch=7, tv=90)
# ================= 1 reclamar =================
i1, mar, pao, fal, egi, res, d1, nar, inv, c2 = b["I1"], b["I1b"], w("I1b", "E"), b["I1c"], w("I1c", "Do", 3), b["I1d"], b["D1"], w("D1", "nariz"), b["I1e"], b["C2"]
golpe(i1 + .1, .95); marcha(i1 + .2, mar - .05, [0, 0], .26, 86, ME, [(4, .5), (3, .5), (2, .5), (3, .5), (4, 1), (0, 1)], 3, 98)
ab = w("I1b", "abriu") - .1; cresc(11, tri(1, 0), mar, ab, 40, 110); golpe(ab, .9); pad(ab, pao - .02, [0, 3, 4], .42, 82, tema=[(0, 1), (4, 1), (7, 2)], ch=4, tv=104, coro=74, passo=2)
pad(pao, fal - .05, [0, 5, 3, 4], .3, 62, tema=[(7, 1), (9, .5), (7, .5), (4, 1), (5, 1), (4, 2)], ch=12, tv=100)
marcha(fal, egi - .04, [0, 5, 3, 4], .36, 66, ME, [(7, 2), (6, .5), (5, .5), (4, 2), (3, .5), (2, .5), (1, 2)], 7, 92); golpe(egi, .8); marcha(egi + .1, res - .05, [0, 1], .42, 92, ME, [(0, 1), (1, .5), (0, .5), (-2, 2)], 4, 92)
sobe(res, res + .8); pad(res + .1, d1 - .05, [3, 4], .4, 72, coro=70, tema=[(3, 1), (4, 1), (5, 1), (6, 1)], ch=15, tv=84)
pizz(d1, nar - .4, [0, 0, 1, 1, 2, 2, 3, 3], .17, 90, ME, tema=[(0, .5), (1, .5), (2, .5), (3, .5), (4, .5), (3, .5), (2, .5), (1, .5)], ch=3, tv=96, passo=2); cresc(11, tri(1, 6, ME), d1 + 2, nar - .02, 40, 118); golpe(nar, 1); n(3, g(2, 4), nar + .3, .12, 90); n(3, g(2, 0), nar + .45, .4, 90)
pizz(inv, c2 - .1, [0, 3, 4, 0], .3, 74, tema=[(4, 1), (2, 1), (1, 1), (0, 1)], ch=3, tv=88)
# ================= CTA =================
groove(c2, b["I1f"] - .05, [0, 5, 3, 4], .235, 80)
# ================= 40 anos =================
i1f, mapa, q40, an, i1g, rec, i2 = b["I1f"], w("I1f", "Da"), w("I1f", "Eles"), w("I1f", "anos"), b["I1g"], w("I1g", "e", 2), b["I2"]
marcha(i1f, mapa - .04, [0, 4], .3, 80, ME); pizz(mapa, q40 - .05, [0, 3, 4, 0], .28, 78, tema=TEMA, ch=15, tv=92); [n(6, g(2, (i * 3) % 7, ME), q40 + i * .08, .15, 70 + i) for i in range(int((an - q40) / .08))]; golpe(an, .9); pad(an, i1g - .05, [5, 3], .45, 72, tema=[(4, 1.5), (2, .5), (1, 1)], ch=7, tv=88)
pad(i1g, rec - .05, [0, 3, 4, 0], .42, 60, viol=True, tema=[(2, 1), (4, 1), (5, 1), (4, 1)], ch=15, tv=84); pizz(rec, i2 - .08, [5, 5], .26, 80, ME, tema=[(4, .5), (3, .5), (2, .5), (0, .5)], ch=3, tv=94)
# ================= 2 a desculpa =================
i2b, can, ue, i2c, lig, i2d, hj, i2e = b["I2b"], w("I2b", "vocês"), w("I2b", "E"), b["I2c"], w("I2c", "Que", 2), b["I2d"], w("I2d", "Hoje", 2), b["I2e"]
TAN = [(4, 1.5), (5, .5), (4, 1), (2, 1), (3, 1.5), (4, .5), (3, 1), (1, 1)]
golpe(i2 + .1, .9); pizz(i2 + .15, i2b - .05, [0, 4], .25, 86, tema=TAN, ch=3, tv=100); brilho(w("I2", "bonita"))
pizz(i2b, can - .04, [0, 3], .28, 72); marcha(can, ue - .05, [0, 3, 4, 0], .22, 76, ME, TAN, 3, 92); u = w("I2b", "ué"); ac(1, tri(1, 4, ME), ue, u - ue, 54); [ac(8, tri(1, i), u + j * .3, .2, 88) for j, i in enumerate((4, 3, 0))]
pizz(i2c, lig - .04, [0, 0, 3, 4], .25, 80, tema=TAN, ch=3, tv=92); tensao(lig, i2d - .05, 0, .2, 84, ME, 3)
golpe(w("I2d", "frase"), .7); pizz(i2d + .6, hj - .04, [3, 4], .26, 78); pad(hj, i2e - .05, [0, 5, 3, 4], .45, 60, tema=[(4, 1), (7, 1), (6, .5), (5, .5), (4, 2)], ch=15, tv=92, viol=True)
pr = w("I2e", "problema"); tensao(i2e, pr - .04, 0, .16, 80, ME, 5); golpe(pr, .85); ac(11, tri(1, 6, ME), pr, b["I2f"] - pr - .05, 80)
i2f, som, pos, i2g, enf, iss, i3 = b["I2f"], w("I2f", "some"), w("I2f", "e"), b["I2g"], w("I2g", "Agora"), w("I2g", "isso"), b["I3"]
marcha(i2f, som - .04, [0, 3], .25, 78, ME, TAN, 3, 90); pizz(som, pos - .04, [4, 4], .16, 86, ME, perc=True); groove(pos, i2g - .06, [0, 3], .22, 78)
pad(i2g, enf - .06, [5, 3, 0, 4], .5, 74, tema=[(2, 1), (4, 1), (7, 2), (6, 1), (4, 1)], ch=7, tv=94, coro=60, passo=2); pizz(enf, iss - .04, [0, 3, 4, 4], .24, 82, tema=TAN, ch=3, tv=96); cs = w("I2g", "cansa"); cresc(11, tri(1, 4, ME), iss, cs, 50, 112); golpe(cs + .4, .9)
# ================= 3 domingo =================
i3b, pv, fl, d2, ou, i3c, me, i3d, fe, po, to = b["I3b"], w("I3b", "O"), w("I3b", "E"), b["D2"], w("D2", "Eu"), b["I3c"], w("I3c", "era"), b["I3d"], w("I3d", "fermento"), w("I3d", "Um", 2), w("I3d", "e")
def orgao(t0, t1, ac_, q=.5, v=70):
    k, q = grade(t0, t1, q)
    for i in range(0, k, 2): c = ac_[(i // 2) % len(ac_)]; ac(14, [g(0, c)] + tri(1, c) + [g(2, c)], t0 + i * q, 2 * q * .98, v)
golpe(i3 + .1, .9); orgao(i3 + .1, w("I3", "domingo"), [0, 3, 4, 0], .42, 76); n(8, g(2, 4), w("I3", "domingo") + .3, .15, 90); n(8, g(2, 0), w("I3", "domingo") + .45, .2, 90)
pizz(i3b, pv - .04, [0, 3], .28, 72); marcha(pv, fl - .05, [0, 3, 4, 0], .27, 82, MA, TEMA, 15, 98); cresc(2, tri(2, 4), fl, d2, 40, 108); cresc(1, tri(1, 4), fl, d2, 40, 108)
golpe(d2 + .05, 1.15); ac(2, tri(1, 0, ME) + tri(2, 0, ME), d2 + .05, ou - d2 - .1, 96); ac(4, tri(1, 0, ME), d2 + .05, ou - d2 - .1, 88); ac(1, tri(0, 0, ME) + tri(1, 0, ME), d2 + .05, ou - d2 - .1, 90); tensao(ou, i3c - .1, 5, .3, 84, ME); [n(10, 39, ou + k * .5, .5, 80 - 10 * k) for k in range(3)]
orgao(i3c, me - .04, [0, 3, 0, 4], .5, 60); mch = w("I3c", "machucava"); tensao(me, mch - .03, 0, .16, 88, ME, 4); golpe(mch, 1.1); ac(11, tri(1, 0, ME), mch + .1, i3d - mch - .15, 74)
pad(i3d, fe - .05, [0, 5, 3, 4], .42, 62, viol=True, tema=[(4, 1), (2, 1), (4, 1), (5, 1), (4, 2)], ch=7, tv=86); golpe(fe, .8); [ac(8, tri(1, i), fe + .3 + j * .2, .15, 84) for j, i in enumerate((0, 3, 4))]
pizz(po, to - .04, [0, 0], .2, 70, tema=[(0, .5), (None, .5), (2, .5), (None, .5)], ch=12, tv=80); [n(3, g(1, i), to + i * .1, .12, 70 + 2 * i) for i in range(14)]; cresc(1, tri(1, 4), to, b["I3e"] - .1, 40, 112); [n(5, 38 + k, to + k * .12, .15, 60 + 4 * k) for k in range(12)]
i3e, seg, hum, i3f, apr, cui, i4 = b["I3e"], w("I3e", "E"), w("I3e", "humilha"), b["I3f"], w("I3f", "Aprende"), w("I3f", "Cuida"), b["I4"]
orgao(i3e, seg - .05, [0, 3, 4, 0], .32, 78); mel(15, TEMA, i3e, .3, 88, seg - .05); n(8, g(2, 4), w("I3e", "segunda"), .15, 90); n(8, g(1, 4), w("I3e", "segunda") + .2, .3, 90); golpe(hum + .05, .8); tensao(hum + .1, i3f - .06, 0, .2, 80, ME)
pizz(i3f, apr - .05, [0, 3, 4, 0], .3, 70); pad(apr, cui - .03, [3, 4], .45, 68, tema=[(4, 1), (5, 1), (7, 2)], ch=15, tv=90); pad(cui, i4 - .1, [5, 3, 0, 0], .5, 74, tema=[(4, 1), (2, 1), (4, 1), (7, 2)], ch=7, tv=96, coro=56, passo=2)
# ================= 4 o poço (mais íntimo: violão, oboé e cordas) =================
i4b, meio, lon, fa, sen, i4c, sed, i4d, soz, cin, el, j1, i4e, gen, i4f, cad, con, ct, i4g, foi = b["I4b"], w("I4b", "Meio-dia"), w("I4b", "Jesus"), w("I4b", "E"), w("I4b", "ele"), b["I4c"], w("I4c", "com"), b["I4d"], w("I4d", "Sozinha"), w("I4d", "Já"), w("I4d", "E"), b["J1"], b["I4e"], w("I4e", "Gente"), b["I4f"], w("I4f", "Cada"), w("I4f", "Contou"), w("I4f", "E", 2), b["I4g"], w("I4g", "e")
POCO = [(4, 1.5), (5, .5), (4, 1), (2, 1), (1, 1.5), (2, .5), (0, 2)]
golpe(i4 + .1, .75); pad(i4 + .3, i4b - .05, [5, 3], .5, 66, tema=[(4, 1), (2, 1), (4, 1), (7, 2)], ch=7, tv=86); pad(i4b, meio - .03, [0], .4, 54, viol=True); ac(4, tri(1, 4), meio, lon - meio, 74); ac(11, [g(3, 0), g(3, 2)], meio, lon - meio, 50)
pad(lon, fa - .03, [5, 5, 3, 4], .42, 58, viol=True, tema=POCO, ch=7, tv=92); pad(fa, sen - .03, [5, 1, 4], .5, 62, viol=True); pad(sen, i4c - .06, [3, 0], .5, 62, viol=True, tema=[(4, 2), (2, 1), (0, 2)], ch=15, tv=82)
cresc(1, tri(1, 0) + [g(2, 0)], i4c, w("I4c", "mar"), 40, 114); cresc(2, tri(2, 0), i4c, w("I4c", "mar"), 30, 108); mel(4, [(0, 1), (4, 1), (7, 3)], w("I4c", "Aquele"), .4, 100, sed); n(12, g(3, 2), w("I4c", "sede"), 1.0, 84); ac(1, [g(1, 5), g(1, 7)], sed, i4d - sed - .05, 44)
pad(i4d, soz - .03, [5, 3], .45, 54, viol=True, tema=POCO, ch=15, tv=80); pad(soz, cin - .03, [5, 1, 3], .5, 58, viol=True, tema=[(4, 1), (3, .5), (2, .5), (1, 2)], ch=7, tv=86)
for k in range(5): n(12, g(2, [7, 6, 5, 4, 2][k]), w("I4d", "cinco") - .55 + k * .24, .9, 88)
ac(1, tri(1, 5), cin, el - cin, 54); ac(1, tri(1, 4), el, j1 - el - .1, 50); pad(j1, i4e - .03, [0], .45, 56, viol=True); brilho(j1 + .5, 60)
[ac(8, tri(1, i), i4e + .1 + j * .25, .18, 74) for j, i in enumerate((3, 4, 0))]; marcha(gen, i4f - .05, [0, 4], .34, 76, ME)
pad(i4f, cad - .03, [5, 3], .45, 58, viol=True); pad(cad, con - .03, [5, 1], .45, 58, ME, tema=[(4, 1), (3, 1), (2, 1), (0, 1)], ch=7, tv=88); tensao(con, ct - .1, 5, .3, 66, ME); pad(ct, i4g - .05, [3, 0], .5, 74, tema=[(4, 1), (7, 2), (4, 1)], ch=7, tv=96, coro=60, passo=2)
lg = w("I4g", "largou"); golpe(lg + .34, .7); pizz(lg + .5, foi - .03, [4], .2, 80); dia, car, la, i4h, enc, f1 = b["I4g2"], w("I4g2", "carregando"), w("I4g2", "E"), b["I4h"], w("I4h", "E"), b["F1"]
marcha(foi, dia - .15, [0, 3, 4, 0], .24, 92, MA, TEMA, 15, 104); ac(1, tri(1, 0) + tri(2, 0), foi, dia - foi - .15, 76)
pad(dia, car - .03, [5, 3], .6, 50, viol=True, tema=[(2, 1), (1, 1), (0, 2)], ch=7, tv=78); marcha(car, la - .1, [0, 5, 3, 4], .4, 62, ME, [(4, 1), (3, .5), (2, .5), (3, 1), (0, 1)], 7, 82)
jl = w("I4g2", "lá"); cresc(1, tri(1, 3) + tri(2, 3), la, jl, 40, 112); pad(jl, i4h - .03, [0, 4], .4, 88, tema=[(4, 1), (7, 1), (9, 2)], ch=4, tv=108, coro=84, passo=2)
pad(i4h, enc - .03, [5, 3], .5, 66, viol=True, tema=POCO, ch=7, tv=92); pad(enc, f1 - .12, [3, 4, 0], .5, 84, tema=[(4, 1), (5, .5), (4, .5), (7, 3)], ch=7, tv=104, coro=76, passo=2)
# ================= final =================
ff_, fo, f2, ol, da, f3, vc, f4, vai = w("F1", "Fala", 2), w("F1", "A", 2), b["F2"], w("F2", "E"), w("F2", "ele"), b["F3"], w("F3", "De"), b["F4"], w("F4", "Vai")
pizz(f1, ff_ - .05, [0, 0, 3, 4], .27, 80, tema=TAN, ch=3, tv=94); golpe(ff_, .6); pizz(ff_ + .1, fo - .05, [3, 4], .28, 74); pad(fo, f2 - .05, [0, 3, 4], .4, 88, tema=[(0, 1), (4, 1), (7, 2), (9, 2)], ch=4, tv=108, coro=80, passo=2)
tensao(f2, ol - .15, 0, .24, 74, ME, -3); [n(12, g(2, 4 - (k % 2)), f2 + k * .24, .1, 60) for k in range(int((ol - f2) / .24))]; pizz(ol, da - .04, [0, 3], .28, 74); fr = w("F2", "força"); cresc(1, tri(1, 4) + tri(2, 4), da, fr + .2, 40, 112); sobe(da, fr + .3); pad(fr + .2, f3 - .08, [0, 3], .4, 90, tema=[(4, 1), (7, 1), (9, 2)], ch=4, tv=108, coro=80, passo=2)
cz = w("F3", "cansa"); tensao(f3, cz - .03, 0, .2, 78, ME); golpe(cz + .4, .8); nn = w("F3", "não"); cresc(1, tri(1, 4) + [g(2, 4)], vc, nn, 40, 110); cresc(2, tri(2, 4), vc, nn, 30, 104)
ac(1, tri(0, 0) + tri(1, 0) + tri(2, 0), nn, f4 - nn - .05, 100); ac(2, tri(2, 0), nn, f4 - nn - .05, 92); mel(4, [(4, 1), (7, 3)], nn, .3, 106, f4); brilho(nn, 92)
pizz(f4, vai - .04, [0, 3, 4, 0], .26, 80, tema=TEMA, ch=3, tv=94); pizz(vai, 239.24, [5, 4], .25, 80, ME, tema=TAN, ch=3, tv=94); pizz(239.3, FIM, [0], .175, 78)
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
