"""Efeitos do curto 16: recorta do acervo (sem gastar crédito), sintetiza bipe/rebobinar/fungada e escreve som.json preso às palavras.
Uso: python3 tools/som_fornalha16.py  &&  python3 tools/mix.py episodios/curto-16-fornalha"""
import json, os, subprocess
EP = "episodios/curto-16-fornalha/"; A = EP + "audio/"; X = A + "sfx/"; os.makedirs(X, exist_ok=True)
W = json.load(open(A + "words.json")); T0 = {b["id"]: b["start"] for b in W["blocks"]}; FIM = W["total"]
def w(b, t, n=1): return [x["start"] for x in W["words"] if x["block"] == b and x["text"].strip(".,:!?").lower() == t.lower()][n - 1]
def ff(*a): subprocess.run(["ffmpeg", "-v", "error", "-y", *a], check=True)
def corta(nome, src, ini=0, dur=None, ent=.01, sai=.25, extra=""):
    p = f"episodios/{src}.mp3"; d = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p])); dur = min(dur or d, d - ini)
    ff("-ss", str(ini), "-t", str(dur), "-i", p, "-af", (extra + "," if extra else "") + f"afade=t=in:d={ent},afade=t=out:st={max(0, dur - sai)}:d={sai}", "-b:a", "192k", X + nome + ".mp3")
L = lambda ep, n: f"{ep}/audio/sfx/{n}"
E1, E3, E7, E9, E14, AC, C15 = "01-elias-carmelo", "03-davi-golias", "07-juizo-final", "09-nao-tenha-medo", "14-trombetas-nao-sao-o-fim", "corpo-01-acido-pra-metal", "curto-15-ceia-perfeita"
b = T0; k = lambda t: round((t - .06) * 30) / 30
g1 = k(w("G1", "fogo")) - .12; d0 = k(b["G2"]); nao = w("G2", "não"); rb = k(b["C1"]) - .66
B = []
def s(sfx, t, pico, duck=-6, alinha=False): pico = pico + 2 if pico >= -15 and sfx not in ('rebobina', 'coracao') else pico; B.append({"sfx": sfx, "t": round(t, 3), "pico": pico, "alinha": alinha, "duck": duck})
# recortes
for n, a in {"fogo1": (L(E1, "fogo_ruge"), 0, 1.7, .05, .4), "fogo2": (L(E1, "fogo_ruge"), 2, 2.7, .05, .4), "fogo3": (L(E1, "fogo_ruge"), 4.4, 3.2, .3, .6), "fogo4": (L(E1, "fogo_ruge"), 1, 1.3, .3, .3),
    "estouro": (L(E7, "fogo"), 0, 2.2, .01, .8), "boom": (L("02-vulto-da-noite", "boom"), 0, 1.6, .005, .8), "whoosh": (L("corpo-01-acido-pra-metal", "whoosh"),), "whoosh_mole": (L(E1, "whoosh"),), "whoosh_rev": (L(E3, "whoosh_rev"),),
    "corrente": (L(E7, "corrente"),), "tremor": (L(E7, "tremor_chao"),), "terra": (L(E7, "impacto_terra"), 0, 1.6, .005, .8), "pedras": (L(E1, "pedras"), 0, 1.3, .01, .5), "carimbo": (L(E7, "carimbo_forte"),), "brilho": (L(E7, "brilho_roupa"), 0, 1.3, .01, .6),
    "tilintar": (L(E7, "tilintar"), 0, 1.2, .01, .6), "slam": (L(E3, "slam"), 0, 1.2, .005, .7), "trombeta": (L(E14, "trombeta_curta"),), "pano": (L(E7, "pano"),), "tum": (L(E7, "tum"),), "pisada": (L(E3, "pisada"), 0, 1.1, .005, .5), "leao": (L(E7, "leao"), 0, 1.6, .1, .6), "rugido": (L(E3, "leao"), 0, 1.6, .02, .6),
    "luz": (L("02-vulto-da-noite", "luz"), 0, 2.4, .4, .9), "luz_passa": (L(E7, "luz_passa"), 0, 1.9, .05, .8), "riser": (L(E1, "riser"), 1.4, 1.5, .25, .05), "slam_g": (L(E3, "slam_grande"), 0, 1.4, .005, .8), "repreende": (L(E7, "repreende"), 0, 1.6, .005, .8), "pedra_lenta": (L(E3, "pedra_lenta"), 0, 1.4, .1, .3),
    "coracao": (L("02-vulto-da-noite", "coracao"), 0, 1.2, .02, .3), "tictac": (L(E7, "relogio_rapido"), 0, 1.3, .01, .05), "vidro": (L(E9, "quadro_cai"), 0, 1.5, .005, .5), "vapor": (L(E1, "vapor"), 0, 1.1, .02, .5), "chiado": (L(AC, "chiado_curto"),), "fritura": (L(AC, "fritura"), 0, 1.4, .05, .5), "risco": (L(AC, "risco_disco"),),
    "ding": (L(AC, "tchan"),), "marca": (L(C15, "marca_texto"),), "pop": (L(C15, "pop"),), "susto": (L(E7, "susto"),), "tocha": (L(E9, "tocha"), 0, 1.3, .02, .4), "brasa": (L(E9, "brasa"), 0, 1.4, .02, .4), "impacto_luz": (L(E7, "impacto_luz"),), "povo": (L(E7, "multidao"), 0, 1.5, .1, .5), "cela": (L("08-o-que-deus-nao-pode", "cela"), 0, 1.1, .005, .5), "multidao": (L(E7, "multidao"), 1, 1.6, .15, .5), "passos": (L(E3, "exercito_vibra"), 0, .5, .1, .3)}.items(): corta(n, *a)
os.remove(X + "passos.mp3")
# rebobinar = a própria fala do gancho, ao contrário e acelerada (som de fita)
ff("-t", str(b["C1"] - .75), "-i", A + "voz.wav", "-af", f"areverse,asetrate={int(48000 * 2.6)},aresample=48000,atempo={(b['C1'] - .75) / .72 / 2.6:.4f},highpass=f=400,lowpass=f=8000,tremolo=f=22:d=0.5,afade=t=in:d=0.04,afade=t=out:st=0.62:d=0.1", "-ac", "2", "-b:a", "192k", X + "rebobina.mp3")
# bipes da câmera térmica e fungadas (ruído filtrado)
for n, fr in (("bip", 1480), ("bip4", 2217)): ff("-f", "lavfi", "-i", f"sine=f={fr}:d=0.09:r=48000", "-af", "afade=t=in:d=0.004,afade=t=out:st=0.055:d=0.035,volume=0.6", "-ac", "2", "-b:a", "192k", X + n + ".mp3")
ff("-f", "lavfi", "-i", "anoisesrc=c=pink:d=0.7:r=48000:a=0.8:seed=5", "-af", "bandpass=f=2300:w=1900,volume='if(between(t,0,0.2),sin(PI*t/0.2)*(0.5+t*3),if(between(t,0.3,0.62),sin(PI*(t-0.3)/0.32)*(0.6+t),0))':eval=frame,volume=40", "-ac", "2", "-b:a", "192k", X + "funga.mp3")
# ---- gancho ----
s("whoosh", 0, -20); s("fogo1", 0, -21, -5); s("estouro", g1 + .02, -13, -5); s("boom", g1 + .22, -14, -5, True); s("whoosh", d0 - .05, -19); s("fogo2", d0, -21, -5); s("tum", nao, -16, -5, True); s("rebobina", rb - .02, -15, -3)
# ---- como foram parar ali ----
c1 = k(b["C1"]); gi = k(w("C1", "pra")); de = w("C1", "destruiu"); s("corrente", c1 + .15, -22); s("corrente", w("C1", "deles") - .1, -24); s("tremor", gi, -20, -5); s("whoosh_mole", de - .35, -20); s("terra", de + .02, -14, -5, True); s("pedras", de + .3, -19)
for t in (w("C2", "Trocaram") + .24, w("C2", "até") + .1, w("C2", "nome") + .2): s("carimbo", t, -14.5, -5, True)
s("whoosh_mole", k(w("C2", "E")) - .1, -21); s("brilho", w("C2", "chefes"), -19)
s("whoosh_mole", b["S1"] - .05, -20); s("slam", w("S1", "quase") + .05, -16, -6, True); s("tilintar", w("S1", "quase") + .15, -20)
s("trombeta", b["S2"] - .06, -18, -7); aj = w("S2", "ajoelha"); s("pano", aj - .15, -19); s("pisada", aj + .12, -15, -6, True); s("leao", k(w("S2", "Quem")) - .05, -17, -5); fg = w("S2", "fogo"); s("estouro", fg - .05, -14, -5); s("luz_passa", b["S3"] - .1, -23)
s("trombeta", b["S4"] - .06, -19, -7); s("pano", w("S4", "mundo"), -20); s("pano", w("S4", "mundo") + .25, -20); s("pisada", w("S4", "caiu") + .12, -15, -6, True); s("whoosh", w("S4", "Menos") - .12, -20); s("tum", w("S4", "três"), -17, -6, True); s("whoosh", w("S4", "E") - .05, -20); s("whoosh_mole", w("S4", "contar") - .1, -22)
# ---- o rei ----
mao = w("R1", "mão"); s("tum", b["R1"] + .3, -19, -6, True); s("riser", mao + .08 - 1.5, -17, -6); s("slam", mao + .12, -14.5, -5, True)
s("luz", w("R2", "Deus") - .3, -21); se = k(w("R2", "E", 2)); s("coracao", se, -14, -4); th = w("R2", "não", 2) + .06; s("pedra_lenta", th - .75, -18); s("slam_g", th, -13, -5, True); s("repreende", th + .02, -17); s("pedras", th + .35, -20)
sete = w("F1", "sete"); s("tictac", b["F1"], -16, -5); s("vapor", sete - .7, -21); s("vidro", sete, -13, -4, True); s("estouro", sete + .1, -17); mat = k(w("F2", "matou")) - .1
s("fogo4", b["F2"], -21); s("leao", b["F2"] + .1, -18, -5); s("estouro", mat + .02, -12.5, -5); s("boom", mat + .22, -13, -5, True)
k1 = k(b["K1"]) - .2; s("susto", k1 + .1, -17, -5); s("pisada", k1 + .79, -16, -5, True); la = k(w("K1", "lá"))
for i in range(4): s("pop", la + .1 + i * .24, -21, -5, True)
s("risco", w("K1", "não") - .02, -15, -4)
# ---- CTA ----
ct = k(b["CT"]); s("chiado", ct + .05, -18, -5); s("whoosh", ct + .15, -20); s("pop", w("CT", "EU"), -16, -5, True); s("ding", w("CT", "EU") + .04, -21); s("marca", w("CT", "diferente") - .1, -18, -5); s("marca", w("CT", "explicada") - .1, -18, -5)
# ---- a contagem ----
v1 = k(b["V1"]); s("whoosh", v1 - .05, -18); s("fogo4", v1 + .1, -20); v1b = k(w("V1", "E")); s("bip", v1b + .02, -20, -4); s("bip", v1b + .14, -20, -4)
for t in (w("V1", "um"), w("V1", "dois"), w("V1", "três", 2)): s("bip", t - .02, -16, -3, True)
q4 = w("V1", "quatro"); s("riser", q4 - 1.0, -20); s("bip4", q4 - .02, -15, -3, True); s("bip4", q4 + .1, -16, -3, True); s("impacto_luz", q4 + .05, -14.5, -5)
v2 = k(b["V2"]) - .1; s("tocha", v2, -18, -5); s("luz", v2 + .3, -20)
# ---- perícia ----
p1 = k(b["P1"]); duz = w("P1", "duzentos"); s("whoosh", p1 - .05, -20); s("tocha", p1 + .1, -21); s("fritura", duz, -18, -5); s("ding", duz + .02, -19); p1b = k(w("P1", "Tua")); che = w("P1", "chega"); s("whoosh", p1b - .08, -18); s("chiado", che - .02, -14, -4)
s("whoosh_mole", b["P2"] - .1, -20); s("tilintar", w("P2", "Nem"), -21); s("carimbo", w("P2", "fio"), -14, -5, True); s("whoosh", k(w("P2", "Nem", 2)) - .06, -21); s("funga", w("P2", "Nem", 2) - .12, -17, -4); s("carimbo", w("P2", "fumaça"), -14, -5, True)
cd = w("P3", "corda"); s("brasa", b["P3"], -17, -5); s("tocha", w("P3", "sumiu"), -20); s("whoosh", cd - .06, -18); s("carimbo", cd + .1, -14, -5, True)
# ---- final ----
s("povo", b["E1"], -19, -5); s("whoosh_mole", w("E1", "quarto") - .15, -20); s("luz", w("E1", "a"), -22); s("tremor", w("E1", "não"), -21); s("leao", b["E2"] - .1, -18, -5); fo = w("E2", "fogo"); s("cela", fo + .5, -12, 0, True); s("boom", fo + .5, -15, 0, True); s("estouro", FIM - .5, -17, 0)
json.dump({"musica": {"origem": "composição própria em MIDI (tools/musica_fornalha16.py) com o soundfont FluidR3 GM; sem crédito"}, "sfx": {}, "sfx_origem": "acervo dos episódios anteriores + síntese local (tools/som_fornalha16.py)",
    "mix": {"musica_fala_db": -17.5, "musica_silencio_db": -10, "fade_final_s": .05, "camas": [], "batidas": sorted(B, key=lambda x: x["t"])}}, open(EP + "som.json", "w"), ensure_ascii=False, indent=1)
usados = {x["sfx"] for x in B}; [os.remove(X + f) for f in os.listdir(X) if f[:-4] not in usados]; print(len(B), "batidas,", len(usados), "efeitos")
