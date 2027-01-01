"""Trilha do ep. 45: composição própria em MIDI (sol maior; menor nas casas), tocada com o soundfont FluidR3 GM.
Um tema só ("o lar"): caixinha de música no gancho, some quando a casa não tem bênção, volta inteiro quando a porta de Zaqueu abre. Não gasta crédito.
Precisa de: apt-get install fluidsynth fluid-soundfont-gm.  Uso: python3 tools/musica_ep45.py"""
import json, random, struct, subprocess, tempfile
EP = "episodios/45-casa-que-deus-nao-abencoa/audio/"
W = json.load(open(EP + "words.json")); b = {x["id"]: x["start"] for x in W["blocks"]}; FIM = W["total"]
def w(bl, t, n=1): return [x["start"] for x in W["words"] if x["block"] == bl and x["text"].strip(".,:!?…").lower() == t.lower()][n - 1]
random.seed(45); ev = []
def n(ch, p, t, d, v):
    if t >= FIM - .02 or d <= 0: return
    v = max(1, min(127, int(v + random.uniform(-4, 4)))); t = max(0, t + (random.uniform(-.004, .004) if ch != 9 else 0)); ev.extend([(t, 1, bytes([0x90 | ch, int(p), v])), (min(FIM, t + d), 0, bytes([0x80 | ch, int(p), 0]))])
def cc(ch, c, v, t=0): ev.append((max(0, t), 0, bytes([0xB0 | ch, c, max(0, min(127, int(v)))])))
# 0 contrabaixo pizz 1 cordas 2 coro 3 clarinete 4 trompas 5 taiko 6 harpa 7 oboé 8 pizzicato 9 bateria 10 tímpano 11 tremolo 12 caixinha de música 13 violão nylon 14 órgão 15 flauta
PROG = {0: 45, 1: 48, 2: 52, 3: 71, 4: 60, 5: 116, 6: 46, 7: 68, 8: 45, 10: 47, 11: 44, 12: 10, 13: 24, 14: 19, 15: 73}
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
LAR = [(4, 1), (2, .5), (4, .5), (7, 1.5), (6, .5), (5, 1), (4, 1), (2, 2), (3, 1), (1, .5), (3, .5), (6, 1.5), (5, .5), (4, 3)]
ANDA = [(0, .5), (2, .5), (4, 1), (3, .5), (2, .5), (1, 1), (0, .5), (1, .5), (2, 1), (4, 2)]
FOFOCA = [(4, .5), (None, .5), (4, .5), (3, .5), (2, 1), (0, 1), (1, .5), (None, .5), (1, .5), (2, .5), (3, 1), (4, 1)]
LAM = [(4, 1.5), (3, .5), (2, 1), (1, 1), (2, 1.5), (1, .5), (0, 2), (4, 1), (5, 1), (4, 1), (2, 1), (1, 3)]
bt, nao, tem, na2, ta = .16, w("H1", "Não"), w("H1", "Tem"), w("H1", "não", 2), w("H1", "Tá")
golpe(bt, .8); mel(12, LAR, bt + .2, .3, 98, nao - .05); golpe(nao, .75); pizz(tem, na2 - .05, [0, 5], .3, 76, ME, tema=FOFOCA, ch=3, tv=88); golpe(na2, 1); marcha(na2 + .15, ta - .05, [0], .28, 78, ME); marcha(ta, b["H2"] - .06, [0, 5, 3, 4], .36, 74, ME, LAM, 4, 84)
h2, pl, esq, h3, pes, h4, sua, i1 = b["H2"], w("H2", "Deus"), w("H2", "Esquece"), b["H3"], w("H3", "esquece"), b["H4"], w("H4", "Pode"), b["I1a"]
pizz(h2, pl - .05, [0, 3, 4, 0], .32, 72, tema=ANDA, ch=15, tv=86); mel(12, LAR, pl, .34, 100, esq - .05); pad(pl, esq - .05, [0, 3], .34, 50, harpa=False); golpe(esq, .85); ac(11, tri(1, 0, ME), esq + .1, h3 - esq - .15, 56)
pizz(h3, pes - .06, [0, 3, 0, 4], .34, 76, tema=FOFOCA, ch=3, tv=88); ac(1, tri(1, 5, ME), pes, h4 - pes - .05, 62); tensao(h4, sua - .06, 0, .28, 74, ME, 3); golpe(sua + .1, .8); ac(1, tri(0, 0, ME) + tri(1, 0, ME), sua + .2, i1 - sua - .3, 58); n(12, g(2, 4, ME), sua + .7, .9, 84)
# ================= 1 a mãe =================
i1b, pal, cor, i1c, mae, i1d, ema, i1e, j1, i1f, tc, m1, i1g, ela, i1h, c1 = b["I1b"], w("I1b", "Era"), w("I1b", "Corbã"), b["I1c"], w("I1c", "Não"), b["I1d"], w("I1d", "E"), b["I1e"], b["J1"], b["I1f"], w("I1f", "tô"), b["M1"], b["I1g"], w("I1g", "ela") - .15, b["I1h"], b["I2a"]  # c1 = fim da casa 1
golpe(i1 + .1, .85); pad(i1 + .2, i1b - .06, [5, 3], .5, 58, ME, tema=LAM, ch=7, tv=84)
pizz(i1b, pal - .05, [0, 3, 4, 0], .34, 74, ME, tema=FOFOCA, ch=3, tv=86); tensao(pal, cor - .05, 4, .24, 72, ME, 3); golpe(cor, .9); ac(2, tri(1, 0, ME) + [g(2, 4, ME)], cor + .1, i1c - cor - .15, 70)
pizz(i1c, mae - .05, [0, 1], .32, 72, ME); pad(mae, i1d - .08, [5, 4], .5, 58, ME, tema=LAM, ch=7, tv=88); cresc(2, tri(1, 0) + tri(2, 0), i1d, ema - .05, 40, 92); brilho(i1d + .2, 84); pad(ema, i1e - .06, [5, 0], .5, 54, ME, tema=[(4, 1), (2, 1), (0, 2)], ch=7, tv=84)
cresc(11, tri(1, 4, ME), i1e, j1 - .03, 40, 100); golpe(j1, .8); pad(j1, b["C1"] - .08, [0, 3], .42, 80, ME, coro=62, tema=[(4, 1), (7, 2)], ch=4, tv=98, passo=2)
pizz(i1f, tc - .05, [0, 3], .32, 72, ME, tema=FOFOCA, ch=3, tv=84); marcha(tc, m1 - .08, [0, 1], .24, 80, ME, [(4, .5), (5, .5), (4, .5), (3, .5)], 3, 90); ac(1, tri(1, 5, ME), m1, i1g - m1 - .05, 48); mel(12, LAR, m1 + .1, .46, 90, i1g - .1)
pad(i1g, ela - .05, [0, 3, 4, 0], .36, 76, coro=60, tema=LAR, ch=15, tv=94); pad(ela, i1h - .05, [5, 4, 5], .56, 50, ME, tema=LAM, ch=7, tv=82); ac(1, tri(1, 3) + [g(2, 3)], i1h, c1 - i1h - .1, 66); brilho(i1h + .2, 88)
# ================= CTA =================
groove(b["C1"], i1f - .06, [0, 5, 3, 4], .25, 78)
# ================= 2 dinheiro dos outros =================
i2, i2b, he, di, i2c, so, pe, vi, i2d, ep, p1, p2, i2e, tro, deu, i3 = b["I2a"], b["I2b"], w("I2b", "A"), w("I2b", "A", 2), b["I2c"], w("I2c", "Só"), w("I2c", "pedra"), w("I2c", "viga"), b["I2d"], w("I2d", "E"), b["P1"], b["P2"], b["I2e"], w("I2e", "Pode", 2), w("I2e", "Deus"), b["I3a"]
golpe(i2 + .1, .85); marcha(i2 + .2, i2b - .06, [0, 1], .3, 80, ME, FOFOCA, 3, 92)
for t, f, i in ((i2b, he, 0), (he, di, 3), (di, i2c, 4)): golpe(t, .45); marcha(t + .1, f - .05, [i], .36, 72, ME, [(4, 1), (3, .5), (2, .5), (0, 2)], 7, 84)
pad(i2c, so - .05, [0, 3], .36, 74, tema=LAR, ch=12, tv=98); marcha(so, pe - .05, [0, 5], .32, 78, ME, LAM, 4, 86); golpe(pe, 1); tensao(pe + .15, vi - .05, 0, .2, 84, ME, 4); golpe(vi, .95); tensao(vi + .15, i2d - .08, 4, .2, 82, ME, 3)
ac(1, tri(1, 5, ME), i2d, ep - i2d, 46); mel(12, [(4, 1), (2, 1), (0, 1), (2, 1)] * 3, i2d + .1, .5, 78, ep, 2, ME); cresc(11, tri(1, 0, ME) + [g(1, 1, ME) - 1], ep - .1, p1 - .03, 36, 108); golpe(p1, 1.05); tensao(p1 + .1, p2 - .03, 0, .17, 86, ME, 3); golpe(p2, 1.05); tensao(p2 + .1, i2e - .1, 3, .17, 86, ME, 3)
pizz(i2e, tro - .04, [0, 3, 4, 0], .28, 76, tema=ANDA, ch=15, tv=90); pizz(tro, deu - .05, [0, 4], .28, 76, tema=ANDA, ch=3, tv=88); golpe(deu, .6); marcha(deu + .1, i3 - .1, [0, 5], .46, 72, ME, LAM, 4, 80)
# ================= 3 menos paz =================
me, i3b, tv, nin, i3c, den, prt, i3d, mel_, doq, bri, i3e, dq, mlh, i4 = w("I3a", "menos"), b["I3b"], w("I3b", "Televisão"), w("I3b", "E", 2), b["I3c"], w("I3c", "Da", 2), w("I3c", "prato"), b["I3d"], w("I3d", "melhor"), w("I3d", "do"), w("I3d", "briga"), b["I3e"], w("I3e", "Deus"), w("I3e", "melhor"), b["I4a"]
golpe(i3 + .1, .8); pizz(i3 + .2, me - .05, [0, 3, 4, 0], .3, 80, tema=ANDA, ch=15, tv=94); ac(11, tri(1, 0, ME), me, i3b - me - .05, 60); golpe(me, .5)
pizz(i3b, tv - .04, [0, 3], .3, 82, tema=FOFOCA, ch=3, tv=92); pizz(tv, nin - .05, [0, 4, 5, 4], .27, 86, tema=ANDA, ch=4, tv=90); pad(nin, i3c - .06, [5, 4], .6, 46, ME, harpa=False, tema=[(4, 1), (2, 1), (1, 2)], ch=7, tv=78)
pad(i3c, den - .04, [0, 3, 4, 0], .32, 76, tema=LAR, ch=15, tv=96, passo=2); tensao(den, prt - .03, 0, .18, 84, ME, 4); golpe(prt, .9); marcha(prt + .1, i3d - .08, [0, 1], .17, 90, ME, [(4, .5), (5, .5), (4, .5), (3, .5)], 3, 96)
ac(1, tri(1, 4), i3d, mel_ - i3d - .05, 56); mel(6, [(4, 1), (7, 1), (4, 1)], i3d + .1, .5, 78, mel_ - .05, 1); pad(mel_, doq - .06, [0, 5, 3, 4], .42, 62, viol=True, tema=LAR, ch=7, tv=92); marcha(doq, bri - .04, [0, 5], .28, 82, ME, FOFOCA, 4, 88); golpe(bri, .8); tensao(bri + .1, i3e - .1, 0, .18, 78, ME, 2)
pizz(i3e, dq - .08, [0, 3, 0, 4], .34, 72, tema=LAR, ch=13, tv=100); mel(15, LAR, i3e, .34, 74, dq - .1); pad(dq, mlh - .05, [5, 3, 4], .5, 64, coro=58, tema=[(2, 1), (4, 1), (5, 1), (7, 2)], ch=7, tv=88); golpe(mlh, .6); pad(mlh, i4 - .1, [0, 0], .4, 88, coro=84, tema=[(7, 1), (9, 2)], ch=4, tv=104); brilho(mlh, 96)
# ================= 4 bíblia aberta =================
i4b, me2, des, nove, poe, i4c, soq, am, i4d, a1, a2, ec, cai, i4e, um, ou, i4f, tel, bv, seg, o1 = b["I4b"], w("I4b", "Na"), w("I4b", "Desde"), w("I4b", "nove"), w("I4b", "Tem"), b["I4c"], w("I4c", "Só"), w("I4c", "não"), b["I4d"], w("I4d", "As"), w("I4d", "As", 2), w("I4d", "E"), w("I4d", "caiu"), b["I4e"], w("I4e", "Uma"), w("I4e", "A", 2), b["I4f"], w("I4f", "segura"), w("I4f", "Bíblia", 2), w("I4f", "segura", 2), b["O1"]
golpe(i4 + .1, .7); pad(i4 + .2, i4b - .06, [0, 5], .5, 56, ME, coro=50); mel(12, LAR, i4 + .3, .42, 90, i4b - .1, 2, ME)
pad(i4b, me2 - .05, [5, 3], .5, 54, ME, harpa=False); mel(12, [(4, 1), (2, 1)] * 4, i4b, .4, 82, des - .05, 2, ME); tensao(des, nove - .03, 0, .16, 76, ME, 6); golpe(nove, .8); pizz(poe, i4c - .08, [0, 1], .32, 72, ME, tema=FOFOCA, ch=3, tv=90)
pizz(i4c, soq - .05, [0, 3, 4, 0], .36, 70, tema=ANDA, ch=15, tv=84); ac(11, tri(1, 4, ME), soq, am - soq - .04, 58); golpe(am, .95); marcha(am + .15, i4d - .08, [0], .3, 76, ME)
pad(i4d, a1 - .05, [0, 3], .46, 62, viol=True, tema=LAR, ch=7, tv=88); pad(a1, a2 - .05, [5, 3, 4], .42, 66, coro=52, tema=[(7, 1), (6, 1), (4, 2)], ch=15, tv=88); marcha(a2, ec - .04, [0, 5, 3, 4], .25, 88, ME, LAM, 4, 92); cresc(11, tri(1, 4, ME), a2, cai - .15, 40, 112); golpe(cai - .1, 1.1); n(5, 31, cai + .25, 1.2, 104); ac(1, tri(0, 0, ME), cai + .2, i4e - cai - .25, 62)
pizz(i4e, um - .06, [0, 4], .32, 72, ME, tema=FOFOCA, ch=3, tv=86); pad(um, ou - .05, [0, 3, 4, 0], .4, 74, tema=LAR, ch=7, tv=94); pad(ou, i4f - .08, [5, 4], .56, 48, ME, harpa=False, tema=[(4, 1), (2, 1), (1, 1), (0, 2)], ch=3, tv=80)
marcha(i4f, tel - .05, [0, 5], .32, 80, ME, LAM, 4, 86); golpe(tel + .1, 1); ac(11, tri(1, 0, ME), tel + .2, bv - tel - .25, 58); cresc(1, tri(1, 3) + tri(2, 3), bv, seg - .03, 50, 108); golpe(seg, .7); pad(seg, o1 - .1, [0, 0], .4, 90, coro=86, tema=[(4, 1), (7, 2)], ch=4, tv=106); brilho(seg, 96)
# ================= a minha casa não tem jeito / Zaqueu =================
pr, en, f1, era, f2, j2, hj, f2b, f3, dep, zq, qt, f3b, j3, f4, pq, pt, f5, vir = w("O1", "pronto"), w("O1", "Então"), b["F1"], w("F1", "Era"), b["F2"], b["J2"], w("J2", "Hoje"), b["F2b"], b["F3"], w("F3", "Depois"), w("F3", "Zaqueu"), w("F3", "quatro"), b["F3b"], b["J3"], b["F4"], w("F4", "Procura", 2), w("F4", "porta"), b["F5"], w("F5", "virou")
pad(o1, pr - .05, [5, 3], .54, 54, ME, tema=LAM, ch=7, tv=84); pad(pr, en - .08, [5, 4], .54, 58, ME, tema=LAM, ch=7, tv=86); ac(8, tri(1, 4), en, .25, 84); ac(8, tri(1, 0), en + .35, .25, 88); sobe(en + .1, f1 - .05, 8, MA, 66)
pizz(f1, era - .05, [0, 1, 0, 4], .3, 78, ME, tema=FOFOCA, ch=3, tv=92); marcha(era, f2 - .06, [0, 5, 3, 4], .36, 70, ME, LAM, 7, 84)
pad(f2, j2 - .05, [0, 3, 4], .46, 58, viol=True, tema=ANDA, ch=15, tv=84); pad(j2, hj - .05, [3, 4], .46, 64, coro=58, tema=[(4, 1), (7, 2)], ch=7, tv=88, passo=2); pad(hj, f2b - .08, [0, 3, 0], .46, 76, coro=74, tema=LAR, ch=7, tv=98); tensao(f2b, f3 - .08, 0, .2, 84, ME, 3)
pad(f3, dep - .05, [5, 3, 4], .46, 62, coro=52, tema=[(0, 1), (2, 1), (4, 2)], ch=15, tv=84); golpe(dep, .6); pad(dep, zq - .05, [0, 3, 4, 0], .4, 88, coro=76, tema=LAR, ch=1, tv=110); pizz(zq, qt - .35, [0, 3], .28, 82, tema=ANDA, ch=15, tv=96); [ac(8, tri(1, k), qt - .3 + k * .19, .15, 84 + 5 * k) for k in range(4)]; pizz(qt + .5, f3b - .08, [0, 4], .28, 80, tema=ANDA, ch=3, tv=92)
cresc(1, tri(1, 4) + [g(2, 4)], f3b, j3 - .05, 40, 104); cresc(2, tri(2, 4), f3b + .6, j3 - .05, 30, 98); sobe(f3b + 1, j3 - .1, 6, MA, 58); golpe(j3, .65); pad(j3, f4 - .08, [0, 3, 0], .44, 92, coro=92, tema=LAR, ch=4, tv=106, passo=2)
pad(f4, pq - .05, [5, 3], .5, 60, viol=True, tema=[(4, 1), (2, 1), (1, 2)], ch=7, tv=88); cresc(11, tri(1, 4), pq, pt - .02, 50, 104); golpe(pt, .8); pad(pt, f5 - .06, [0, 3, 4, 0], .42, 94, coro=88, tema=LAR, ch=1, tv=114, passo=2); mel(4, LAR, pt, .42, 90, f5 - .06, 1); brilho(pt, 98)
pizz(f5, vir - .05, [0, 3, 4, 0], .3, 80, tema=LAR, ch=15, tv=98); sobe(vir - .4, vir, 6, MA, 70); golpe(vir, .6); pad(vir, FIM - .55, [0, 4], .4, 84, coro=66, tema=[(4, .5), (5, .5), (7, 2)], ch=7, tv=98); n(8, g(2, 2), FIM - .5, .12, 88); n(8, g(2, 1), FIM - .32, .12, 90); n(8, g(2, 0) - 1, FIM - .15, .1, 94)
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
