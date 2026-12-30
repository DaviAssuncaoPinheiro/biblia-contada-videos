"""Som do curto 25 (POV: você orou antes de dormir): vozes cortadas, trilha própria em MIDI (pizzicato, fagote, celesta) e efeitos do acervo, presos aos marcos de audio/voz.json.
A piada mora no silêncio: a trilha cresce até o clique do abajur e corta; sobra só o ronco.
Precisa de: apt-get install fluidsynth fluid-soundfont-gm.  Uso: python3 tools/som_orou25.py"""
import json, re, struct, subprocess, tempfile, glob
import numpy as np
EP = "episodios/curto-25-orou/audio/"; V = json.load(open(EP + "voz.json")); T, F, FIM = V["marcos"], V["falas"], V["total"]; SR = 48000; N = round(FIM * SR); tmp = tempfile.mkdtemp()
PASSO, P0 = .44, 1.76; TROP = P0 + 2.55 * PASSO; RONCO = FIM / 10; CL = T["clique"]
def run(*a, **k): return subprocess.run(a, check=True, capture_output=True, **k).stdout
def le(p, af=None): return np.frombuffer(run("ffmpeg", "-v", "error", "-i", p, *(["-af", af] if af else []), "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"), np.float32).reshape(-1, 2).copy()
def db(x): return 10 ** (x / 20)
# ------------------------------------------------ trilha
ev = []
def n(c, p, t, d, v):
    if 0 <= t < FIM: ev.extend([(t, 1, bytes([0x90 | c, p, max(1, min(127, int(v)))])), (min(t + d, FIM), 0, bytes([0x80 | c, p, 0]))])
PIZ, FAG, CEL, HAR, TRE, CB, TIM, CLA = 0, 1, 2, 3, 4, 5, 6, 7
for c, p in {PIZ: 45, FAG: 70, CEL: 8, HAR: 46, TRE: 44, CB: 43, TIM: 47, CLA: 71}.items(): ev += [(0, 0, bytes([0xC0 | c, p])), (0, 0, bytes([0xB0 | c, 91, 58])), (0, 0, bytes([0xB0 | c, 7, 100]))]
def oit(t, p, v, d=.16): n(PIZ, p, t, d, v); n(PIZ, p + 12, t, d, v * .8); n(FAG, p, t, d, v * .62)
# quadro 0: já começa tenso (dó menor), sem abertura
n(TRE, 48, 0, P0 + .1, 40); n(TRE, 51, 0, P0 + .1, 36)
for i, p in enumerate((36, 43, 42, 43)): n(PIZ, p, .02 + i * .44, .16, 78); n(CB, p, .02 + i * .44, .2, 46)
# passos na ponta do pé: uma nota por pé no chão
for i, p in enumerate((48, 51, 55)): oit(P0 + (i + .92) * PASSO, p, 98)
oit(TROP, 54, 112); n(CLA, 66, TROP, .16, 66); n(CLA, 65, TROP + .16, .5, 60)
oit(P0 + 3.95 * PASSO + .55, 48, 84)
for t in (T["chama"] + .1, T["chama"] + .58): n(PIZ, 67, t, .1, 86); n(PIZ, 72, t + .12, .1, 92)
c0 = T["chama"] + .62
for i in range(9): n(PIZ, (60, 63, 62, 65, 63, 67, 65, 68, 67)[i], c0 + i * .093, .08, 80); n(CLA, (60, 63, 62, 65, 63, 67, 65, 68, 67)[i] + 12, c0 + i * .093, .07, 46)
s = T["sobe"]; oit(s + .04, 43, 90); oit(s + .46, 36, 104)
# cresce em cima da cama: tremolo subindo + tímpano, corta no clique
k = int((CL - s - .5) / .13)
for i in range(k):
    t = s + .5 + i * .13; v = 46 + 66 * i / k
    n(TRE, 48 + i, t, .16, v); n(TRE, 54 + i, t, .16, v); n(TIM, 36, t, .12, v * .9); n(CB, 36, t, .14, v * .8)
# "boa noite": só um acorde de harpa, bem baixo
for i, p in enumerate((60, 64, 67, 72)): n(HAR, p, T["cuJ"] + .08 + i * .07, 1.4, 58)
# piscadinhas
n(PIZ, 79, T["cuM"], .08, 80); n(PIZ, 78, T["cuM"] + .1, .08, 74); n(FAG, 46, T["cuM"] + .32, .5, 60)
# de ré, rapidinho
for i, p in enumerate((67, 65, 63, 62, 60, 58, 55)): oit(T["sai"] + i * .2 + .1, p - 12, 88, .1)
for i, p in enumerate((60, 63, 60, 63)): n(PIZ, p + 12, T["sai"] + .56 + i * .136, .07, 72)
n(PIZ, 55, T["sai"] + 1.5, .1, 80); n(PIZ, 48, T["sai"] + 2.05, .16, 96); n(FAG, 36, T["sai"] + 2.05, .22, 74)
v = T["volta"]; n(CLA, 67, v + .1, .1, 60); n(CLA, 72, v + .28, .1, 60); n(PIZ, 60, v + .5, .1, 74); n(PIZ, 48, v + .86, .16, 92)
# lá fora
f = T["fora"]
for i in range(5): n(PIZ, (48, 55)[i % 2], f + .04 + i * .44, .14, 62)
ab = T["abre"]
for p in (36, 43, 48, 54): n(FAG, p, ab + .1, .75, 84); n(CB, p, ab + .1, .75, 70)
n(TIM, 36, ab + .1, .4, 90); g0 = F["gente"]["ate"] + .72; i = 0; t = g0
while t < T["fim"] - .04: p = (72, 71, 70, 69, 68, 67, 66, 65, 64, 63, 62, 61, 60, 59, 58, 57)[i % 16]; n(PIZ, p, t, .06, 92); n(PIZ, p - 12, t, .06, 80); n(CLA, p, t, .06, 48); t += .088; i += 1
# canção de ninar de Brahms (domínio público) na celesta
q, t = .29, T["fim"] + .02
for p, d in ((67, .5), (67, .5), (70, 1.5), (67, .5), (67, .5), (70, 1.5), (67, .5), (70, .5), (75, 1)):
    if t < T["apaga"] - .05: n(CEL, p + 5, t, d * q * 1.6, 96); n(HAR, p - 7, t, d * q * 1.6, 44)
    t += d * q
for p in (53, 60, 65, 69): n(TRE if False else HAR, p, T["fim"] + .02, 1.8, 50)
# apagou: a tensão volta e emenda no quadro 0
n(TRE, 48, T["apaga"] + .2, FIM - T["apaga"] - .2, 34); n(PIZ, 43, FIM - .42, .14, 70)
ev.sort(key=lambda e: (e[0], e[1])); trk = b"\x00\xff\x51\x03" + (500000).to_bytes(3, "big"); ant = 0
def vl(x):
    o = [x & 127]; x >>= 7
    while x: o.append((x & 127) | 128); x >>= 7
    return bytes(o[::-1])
for t, _, m in ev: k = max(ant, round(t * 1000)); trk += vl(k - ant) + m; ant = k
trk += b"\x00\xff\x2f\x00"; open(tmp + "/m.mid", "wb").write(b"MThd" + struct.pack(">IHHH", 6, 0, 1, 500) + b"MTrk" + struct.pack(">I", len(trk)) + trk)
subprocess.run(["fluidsynth", "-ni", "-q", "-g", "0.7", "-r", str(SR), "-F", tmp + "/m.wav", "/usr/share/sounds/sf2/FluidR3_GM.sf2", tmp + "/m.mid"], check=True, stdout=subprocess.DEVNULL)
mus = np.zeros((N, 2), np.float32); x = le(tmp + "/m.wav")[:N]; mus[:len(x)] = x
# corte seco no clique (sem rabo de reverberação)
g = np.ones(N, np.float32); a, b = int(CL * SR), int((T["cuJ"] + .05) * SR); g[a:b] = 0; g[a - 480:a] = np.linspace(1, 0, 480); mus *= g[:, None]
ref = np.sqrt(np.mean(mus[int(P0 * SR):int(CL * SR)] ** 2)); mus *= db(-24) / ref; mus[:int(P0 * SR)] *= np.linspace(2.0, 1.15, int(P0 * SR))[:, None].astype(np.float32)
# ------------------------------------------------ efeitos: (arquivo, t, pico dBFS, início, duração)
def acha(ep, nome): return sorted(glob.glob(f"episodios/{ep}*/audio/sfx/{nome}.mp3"))[0]
fx = np.zeros((N, 2), np.float32); LOG = []
def s_(ep, nome, t, pico, ini=0, dur=None, volta=False, filtro=None):
    y = le(acha(ep, nome), filtro)[int(ini * SR):]; y = y[:int(dur * SR)] if dur else y; e = min(len(y) // 3, int(.05 * SR)); y[-e:] *= np.linspace(1, 0, e)[:, None]; y[:96] *= np.linspace(0, 1, 96)[:, None]; y *= db(pico) / (np.abs(y).max() + 1e-9); i = int(round(t * SR)); LOG.append((round(t, 2), nome, pico))
    m = min(len(y), N - i); fx[i:i + m] += y[:m]
    if volta and m < len(y): r = y[m:]; fx[:len(r)] += r  # o que sobra no fim entra no começo (loop)
FALANDO = [(F[k]["de"] - .1, F[k]["ate"] + .05) for k in F]
for i in range(10):  # ronco: o mesmo ciclo da animação
    t = i * RONCO + .02
    if T["fora"] - .4 < t + .8 < T["fim"] - .2 or T["fim"] + .6 < t < T["apaga"] - .1: continue
    fala = any(t < b and t + 1.5 > a for a, b in FALANDO); s_("14-", "ronco", t, -21 if fala else -13 if CL - .9 < t < T["cuJ"] or i == 0 else -16, volta=True)
s_("curto-15", "porta_abre", 0, -11, .25); s_("08-", "noite_deserto", 0, -36, 0, 7.9)
for i in range(3): s_("curto-15", "toc", P0 + (i + .92) * PASSO, -27, 0, .2)
s_("curto-24", "pano", TROP, -19); s_("curto-24", "boing", TROP + .02, -25)
s_("", "pssh", T["chama"], -20, 0, .5); s_("curto-24", "corrida", c0, -22, 0, .84); s_("43-", "tum", s + .02, -17); s_("curto-24", "boing", s + .05, -23); s_("curto-24", "pano", s + .47, -18)
s_("", "rugido_curto", s + 1.32, -19, 0, CL - s - 1.33)
s_("curto-21", "botao", CL - .01, -6); s_("curto-24", "pop", CL + .62, -11)
s_("04-", "gole", T["sai"] + .95, -18)
for i in range(2): s_("curto-24", "pano", T["sai"] + .58 + i * .27, -20, 0, .25)
s_("curto-24", "porta", T["sai"] + 1.98, -14); s_("curto-23", "porta_abre", v - .02, -20, 0, .45); s_("curto-24", "pano", v + .42, -17, 0, .35); s_("curto-24", "porta", v + .8, -17)
s_("08-", "noite_deserto", f, -30, 0, T["fim"] - f); s_("curto-24", "whoosh_mole", ab, -18); s_("curto-24", "pano", F["gente"]["ate"] + .62, -22); s_("curto-24", "corrida", g0, -20, 0, .95); s_("curto-24", "risadinha", 0, -90)
s_("curto-24", "pano", T["fim"] + .36, -20); s_("curto-24", "brilho", T["fim"] + .75, -26)
s_("curto-21", "botao", T["apaga"] - .01, -10); s_("curto-24", "pano", T["apaga"] + .3, -23); s_("curto-15", "porta_abre", T["apaga"] + .2, -21, 0, .7, volta=False)
# ------------------------------------------------ vozes: (arquivo, corte, filtro, nível RMS)
def graves(p): return f"asetrate=44100*{p},aresample=44100,atempo={1 / p:.5f}"
VZ = {"jesus": ("jesus", .84, 1.70, "aecho=0.8:0.5:38:0.12", -17), "casa": ("casa", .68, 1.66, graves(.92), -17), "eai": ("eai", .06, .50, graves(.94), -17), "gente": ("gente", .30, 1.56, graves(1.32), -17)}
voz = np.zeros((N, 2), np.float32); sob = np.zeros(N, np.float32)
for k, (arq, a, b, af, niv) in VZ.items():
    y = le(f"{EP}voz/{arq}.mp3", "aresample=44100," + af)[int(a * SR):int(b * SR)]; y[:240] *= np.linspace(0, 1, 240)[:, None]; y[-960:] *= np.linspace(1, 0, 960)[:, None]; y *= db(niv) / np.sqrt(np.mean(y ** 2)); i = int(F[k]["de"] * SR); voz[i:i + len(y)] += y; sob[max(0, i - 4000):i + len(y) + 4000] = 1; print(k, "fala", F[k]["de"], "→", round(F[k]["de"] + len(y) / SR, 2), "| marcado até", F[k]["ate"])
kk = np.ones(4801) / 4801; duck = 1 - .72 * np.convolve(sob, kk, "same"); mix = voz + mus * duck[:, None] + fx * (1 - .5 * np.convolve(sob, kk, "same"))[:, None]
def grava(p, x): subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-c:a", "pcm_s16le", p], input=x.astype(np.float32).tobytes(), check=True)
def lufs(p): e = subprocess.run(["ffmpeg", "-hide_banner", "-i", p, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr; e = e[e.rfind("Summary"):]; return float(re.search(r"I:\s+(-?[\d.]+)", e)[1]), float(re.search(r"Peak:\s+(-?[\d.]+)", e)[1])
alvo = -14.2; grava(tmp + "/a.wav", mix * .5); i, _ = lufs(tmp + "/a.wav"); gan = db(alvo - i) * .5
for _ in range(3):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-af", "aresample=192000,alimiter=limit=0.78:level=disabled:attack=2:release=60,aresample=48000", "-c:a", "pcm_s16le", EP + "mix.wav"], input=(mix * gan).astype(np.float32).tobytes(), check=True); i, p = lufs(EP + "mix.wav"); gan *= db(alvo - i)
print("mix", i, "LUFS, pico", p, "dBTP;", len(LOG), "efeitos"); grava(EP + "musica.wav", mus)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", EP + "musica.wav", "-b:a", "192k", EP + "musica.mp3"], check=True); subprocess.run(["rm", EP + "musica.wav"])
json.dump({"musica": "composição própria em MIDI + canção de ninar de Brahms (domínio público); soundfont FluidR3 GM, sem crédito", "sfx": "acervo dos episódios anteriores", "vozes": "ElevenLabs eleven_v4_turbo", "batidas": sorted(LOG)}, open("episodios/curto-25-orou/som.json", "w"), ensure_ascii=False, indent=1)
