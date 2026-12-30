"""Trilha do curto 15: arranjo próprio de músicas de Natal em domínio público (Jingle Bells, Deck the Halls,
We Wish You a Merry Christmas, Noite Feliz), escrito em MIDI e tocado com o soundfont FluidR3 GM. Não gasta crédito.
Precisa de: apt-get install fluidsynth fluid-soundfont-gm.  Uso: python3 tools/musica_natal15.py"""
import json, struct, subprocess, tempfile, os
EP = "episodios/curto-15-ceia-perfeita/audio/"
W = json.load(open(EP + "words.json")); T0 = {b["id"]: b["start"] for b in W["blocks"]}
def w(b, t, n=1): return [x["start"] for x in W["words"] if x["block"] == b and x["text"].strip(".,:!?").lower() == t.lower()][n - 1]
ev = []
def n(ch, p, t, d, v): ev.extend([(t, 1, bytes([0x90 | ch, p, v])), (t + d, 0, bytes([0x80 | ch, p, 0]))])
PROG = {0: 8, 1: 45, 2: 48, 3: 10, 4: 0, 5: 9, 6: 58, 7: 46, 8: 52, 10: 71}  # celesta, pizzicato, cordas, caixinha, piano, glock, tuba, harpa, coro, clarinete
for c, p in PROG.items(): ev += [(0, 0, bytes([0xC0 | c, p])), (0, 0, bytes([0xB0 | c, 91, 60 if c != 4 else 80])), (0, 0, bytes([0xB0 | c, 7, 100]))]
C, G7, F, AM, FM = [48, 64, 67, 72], [43, 62, 65, 71], [41, 60, 65, 69], [45, 60, 64, 69], [41, 60, 65, 68]
def mel(t, q, notas, chs, fim=9e9, leg=.95):
    for p, d in notas:
        if p and t < fim - .05:
            for c, tr, v in chs: n(c, p + tr, t, min(d * q * leg, fim - t), v)
        t += d * q
    return t
def oompah(t, q, ac, por, fim, v=70, tuba=True, sino=True, bat=False):
    i = 0
    while t < fim - .06:
        a = ac[min(len(ac) - 1, i // por)]
        if i % 2 == 0: n(6 if tuba else 1, a[0] - (0 if a[0] < 50 else 12), t, q * .7, v)
        else:
            for p in a[1:]: n(1, p, t, q * .5, v - 10)
        if sino: n(9, 54, t, .1, 58); n(9, 54, t + q / 2, .1, 38)
        if bat: n(9, 36 if i % 2 == 0 else 38, t, .1, 104); n(9, 42, t + q / 2, .1, 70); n(9, 36, t, .1, 90)
        t += q; i += 1
JB = [(76, 1), (76, 1), (76, 2), (76, 1), (76, 1), (76, 2), (76, 1), (79, 1), (72, 1.5), (74, .5), (76, 4), (77, 1), (77, 1), (77, 1.5), (77, .5), (77, 1), (76, 1), (76, 1), (76, .5), (76, .5), (79, 1), (79, 1), (77, 1), (74, 1), (72, 4)]
# gancho: festa
g2 = T0["G2"]; q = g2 / 8
mel(0, q, JB[:6], [(0, 0, 112), (5, 0, 84), (1, -12, 80)], g2); oompah(0, q, [C], 9, g2)
# o aniversariante do lado de fora: a mesma melodia, lenta e sozinha
h1 = T0["H1"]; q = (h1 - g2) / 8.4
mel(g2 + .1, q, [(76, 1), (79, 1), (72, 1.5), (74, .5), (76, 4)], [(4, 0, 74), (3, 0, 60)]); 
for t, a in ((g2 + .1, AM), (g2 + .1 + 4 * q, FM)):
    for p in a: n(2, p, t, 4 * q, 52)
# quatro casas: caminhada
a1 = T0["A1"]; q = (a1 - h1) / 10
mel(h1, q, [(67, 1), (76, 1), (74, 1), (72, 1), (67, 3), (67, .5), (67, .5), (69, 1), (74, 1)], [(1, 0, 104), (10, 0, 58)], a1); oompah(h1, q, [C, C, F], 4, a1, 62, False)
# casa 1: a música alta (abafada na rua, cheia quando a câmera entra)
a2 = T0["A2"]; ent = w("A1", "que"); q = .27; ev += [(a1 - .01, 0, bytes([0xB0 | c, 7, 62])) for c in (0, 1, 5, 6, 9)] + [(ent - .02, 0, bytes([0xB0 | c, 7, 122])) for c in (0, 1, 5, 6, 9)]
mel(a1, q, JB, [(0, 0, 118), (5, 0, 100), (1, 0, 104)], a2 - .12); oompah(a1, q, [C, C, C, C, F, C, G7], 2, a2 - .12, 96, True, True, True)
ev += [(a2 - .05, 0, bytes([0xB0 | c, 7, 100])) for c in (0, 1, 5, 6, 9)]
# casa 2: briga
mas = w("A2", "Mas"); uva = w("A2", "uva-passa"); a3 = T0["A3"]
for i, p in enumerate([48, 51, 54, 51]): n(1, p, a2 + i * .21, .15, 84)
t, i = mas, 0
while t < uva - .08:
    n(1, [48, 49, 51, 52, 54, 55, 57, 58, 60, 61][min(9, i)], t, .1, 92 + i); n(10, [60, 61, 63, 64, 66, 67, 69, 70, 72, 73][min(9, i)], t, .1, 78); t += .15; i += 1
for p in (36, 48, 54, 60, 63, 66): n(2 if p > 50 else 6, p, uva, .5, 100)
n(9, 49, uva, .5, 70)
for k, p in enumerate((67, 66, 65, 64)): n(10, p, uva + .55 + k * .12, .12 if k < 3 else .35, 80)
# casa 3: Deck the Halls até a foto
foto = w("A3", "tirando"); ct = T0["CT"]; q = (foto - a3) / 12
mel(a3, q, [(79, 1.5), (77, .5), (76, 1), (74, 1), (72, 1), (74, 1), (76, 1), (72, 1), (74, .5), (76, .5), (77, .5), (74, .5), (76, 1.5), (74, .5)], [(0, 0, 108), (1, 0, 92)], foto); oompah(a3, q, [C, G7, C, G7], 3, foto, 66)
for p in (60, 64, 67, 72): n(1, p, foto, .4, 92)
for k, p in enumerate((76, 74, 72)): n(3, p, foto + .55 + k * .3, .5, 70)
# CTA: We Wish You a Merry Christmas
d1 = T0["D1"]; q = (d1 - ct) / 18
mel(ct, q, [(72, 1), (77, 1), (77, .5), (79, .5), (77, .5), (76, .5), (74, 1), (74, 1), (74, 1), (79, 1), (79, .5), (81, .5), (79, .5), (77, .5), (76, 1), (72, 1), (72, 1), (74, 1), (79, 1), (76, 1), (77, 2)], [(0, 0, 112), (5, 0, 78), (1, -12, 84)], d1)
for i, a in enumerate(([41, 60, 65, 69], [46, 58, 62, 65], [43, 59, 62, 65], [48, 60, 64, 67], [46, 58, 62, 67], [41, 60, 65, 69])):
    t = ct + q * (1 + 3 * i); n(6, a[0], t, q * .8, 70)
    for k in (1, 2):
        if t + k * q < d1 - .05: [n(1, p, t + k * q, q * .5, 62) for p in a[1:]]
    for k in range(3): n(9, 54, t + k * q, .1, 60)
# última casa até o fim: Noite Feliz
fim = W["total"]; sua = w("E2", "a"); b = (sua - d1) / 14; q = b / 3
NF = [(67, 1.5), (69, .5), (67, 1), (64, 3), (67, 1.5), (69, .5), (67, 1), (64, 3), (74, 2), (74, 1), (71, 3), (72, 2), (72, 1), (67, 3), (69, 2), (69, 1), (72, 1.5), (71, .5), (69, 1), (67, 1.5), (69, .5), (67, 1), (64, 3), (74, 2), (74, 1), (77, 1.5), (74, .5), (71, 1)]
d3 = T0["D3"]; mel(d1, q, NF, [(3, 12, 96), (4, 0, 78)], leg=1.3)
for i, a in enumerate([C] * 4 + [G7] * 2 + [C] * 2 + [F] * 2 + [C] * 2 + [G7] * 2):
    t = d1 + i * b; forte = i >= 4; cheio = i >= 8
    for k, p in enumerate((a[0], a[1], a[2])): n(7, p, t + k * q, q * 1.6, 66 if not cheio else 80)
    if forte: [n(2, p, t, b * 1.02, 54 + (22 if cheio else 0)) for p in a]
    if cheio: [n(8, p, t, b * 1.02, 60) for p in a[1:]]
for p in (36, 48, 60, 64, 67, 72): n(2, p, sua, fim - sua, 74)
n(3, 84, sua, 1, 100); n(4, 72, sua, 1, 84); [n(5, p, sua + .12 * k, .6, 66) for k, p in enumerate((72, 76, 79, 84))]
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
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", tmp + "/m.wav", "-t", str(fim), "-b:a", "192k", EP + "musica.mp3"], check=True); print("musica.mp3", round(fim, 2))
