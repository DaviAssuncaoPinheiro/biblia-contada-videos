"""Efeitos do curto 19: recorta do acervo (sem gastar crédito), sintetiza cascos e motor engasgando e escreve som.json preso às palavras.
Uso: python3 tools/som_livramento19.py  &&  python3 tools/mix.py episodios/curto-19-livramento
Prévia sem voz: python3 tools/som_livramento19.py previa  (escreve out/previa-19.wav: trilha + efeitos, -14 LUFS)"""
import json, os, subprocess, sys
EP = "episodios/curto-19-livramento/"; A = EP + "audio/"; X = A + "sfx/"; os.makedirs(X, exist_ok=True)
W = json.load(open(A + "words.json")); b = {k["id"]: k["start"] for k in W["blocks"]}; FIM = W["total"]
def w(bl, t, n=1): return [x["start"] for x in W["words"] if x["block"] == bl and x["text"].strip(".,:!?").lower() == t.lower()][n - 1]
def ff(*a): subprocess.run(["ffmpeg", "-v", "error", "-y", *a], check=True)
def corta(nome, src, ini=0, dur=None, ent=.005, sai=.2):
    p = f"episodios/{src[0]}/audio/sfx/{src[1]}.mp3"; d = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p])); dur = min(dur or d, d - ini)
    ff("-ss", str(ini), "-t", str(dur), "-i", p, "-af", f"afade=t=in:d={ent},afade=t=out:st={max(0, dur - sai)}:d={sai}", "-b:a", "192k", X + nome + ".mp3")
E6, E9, E21, E43, C16 = "06-miguel-vs-diabo", "09-nao-tenha-medo", "21-anjo-da-guarda", "43-deus-nao-aguenta-calado", "curto-16-fornalha"
for n, a in {"whoosh": ((C16, "whoosh"),), "whoosh_mole": ((C16, "whoosh_mole"),), "tum": ((E43, "tum"),), "pop": ((E43, "pop"),), "carimbo": ((E43, "carimbo"),), "slam": ((E43, "slam"), 0, .9), "boom": ((C16, "boom"),), "terra": ((E43, "impacto_terra"), 0, 1.3),
    "boing": ((E43, "boing"),), "susto": ((E43, "susto"),), "notificacao": ((E43, "notificacao"),), "ding": ((E43, "ding"),), "luz": ((E43, "impacto_luz"),), "coral": ((E43, "coral_brilho"), 0, 1.9, .02, .7), "coro": ((E9, "coro_gloria"), 0, 3.0, .05, .9), "brilho": ((E9, "brilho_roupa"), 0, 1.3, .01, .6),
    "vapor": (("11-coisas-que-deus-odeia", "vapor_raiva"), 0, 1.0, .02, .4), "baque": ((E43, "baque"),), "moedas": ((E43, "moedas"),), "coracao": ((E43, "coracao"), 0, 1.0), "tapa": ((E43, "tapa"), 0, .7), "saca": ((E6, "espada_saca"),), "golpe": ((E6, "espada_golpe"),),
    "freada": ((E21, "freada"), 0, 1.0, .005, .3), "zurro": ((E21, "zurro"),), "asas": ((E21, "asas_grandes"), 0, 1.5, .02, .5), "rebobina": ((C16, "rebobina"),), "riser": ((E9, "riser"), 1.6, 1.4, .1, .04), "quebra": ((E21, "quadro_cai"), 0, 1.1), "buzina": ((E21, "buzina"), 0, .5, .005, .1), "racha": ((E43, "terra_racha"), 0, 1.2, .01, .5)}.items(): corta(n, *a)
# casco: toc seco de madeira; motor: partida engasgando
ff("-f", "lavfi", "-i", "anoisesrc=c=pink:d=0.12:r=48000:a=0.9:seed=5", "-af", "bandpass=f=900:w=500,volume='exp(-t*70)':eval=frame,volume=5", "-ac", "2", "-b:a", "192k", X + "casco.mp3")
ff("-f", "lavfi", "-i", "anoisesrc=c=brown:d=0.75:r=48000:a=0.9:seed=8", "-af", "bandpass=f=170:w=190,volume='pow(abs(sin(t*3.14159*(9-4*t))),3)*(1-t)':eval=frame,volume=8,afade=t=out:st=0.55:d=0.2", "-ac", "2", "-b:a", "192k", X + "motor.mp3")
B = []
def s(sfx, t, pico, duck=-6, al=False): B.append({"sfx": sfx, "t": round(max(0, t), 3), "pico": pico, "alinha": al, "duck": duck})
def cascos(t, fim, q=.3, p=-25):
    i = 0
    while t < fim - .05: s("casco", t, p if i % 2 == 0 else p - 3, -4, True); t += q / 2; i += 1
def vara(t, p=-14): s("whoosh", t - .24, -20); s("tapa", t, p, -4, True); s("tum", t + .01, p - 4, -5, True)
# ---- gancho: começa no meio do perigo ----
mo, ba, sa = w("G1", "morre"), w("G2", "batendo"), w("G2", "salvando") + .14
s("freada", 0, -17, -4); s("tum", .02, -15, -4); s("saca", .16, -18, -4); s("golpe", mo, -14, -4, True); s("carimbo", mo + .02, -18, -5, True)
s("whoosh_mole", b["G2"] - .14, -22); vara(ba); s("zurro", ba + .28, -23, -4); s("whoosh", w("G2", "quem") - .14, -21); s("golpe", sa, -14.5, -4, True); s("terra", sa + .03, -19, -5, True)
s("whoosh_mole", b["G3"] - .14, -22); s("motor", w("G3", "fez") - .1, -20); s("boing", w("G3", "nem"), -23)
s("rebobina", b["R1"] - .12, -14, -4); s("rebobina", b["R1"] + .5, -17, -4)
# ---- a história ----
cascos(b["A1"], w("A1", "Um") - .1); s("pop", w("A1", "Balaão") - .02, -20, -5, True)
s("whoosh_mole", w("A1", "Um") - .16, -22); fo = w("A1", "fortuna"); s("moedas", fo - .05, -17); s("moedas", fo + .4, -20); am = w("A1", "amaldiçoar"); s("whoosh", am - .16, -21); s("boom", am + .1, -18, -6, True)
s("whoosh_mole", b["A2"] - .14, -22); nao = w("A2", "não"); cascos(b["A2"], nao); s("asas", w("A2", "Deus"), -18, -5); s("boom", nao, -18, -6, True)
# ---- as três paradas ----
def olhar(k, palavra): s("whoosh_mole", b[k] - .16, -22); s("carimbo", w(k, palavra) + .06, -19, -6, True); s("saca", b[k] + .34, -20, -4)
olhar("B1", "Primeira"); sai = w("B1", "sai"); cascos(w("B1", "a"), sai - .1); s("boing", sai - .1, -20); s("whoosh", sai - .06, -20); s("terra", sai + .58, -16, -5, True); vara(w("B1", "apanha"))
de = w("B2", "deram"); s("whoosh_mole", b["B2"] - .14, -22); s("brilho", w("B2", "vaga") - .1, -22); s("pop", de, -19, -5, True); s("slam", de + .1, -15.5, -5, True)
olhar("C1", "Segunda"); es = w("C1", "esmaga") + .04; s("whoosh", es - .24, -20); s("baque", es, -13.5, -4, True); s("terra", es + .02, -18, -5, True); s("susto", es + .1, -20); vara(w("C1", "apanha"))
ac = w("C2", "acabou"); s("whoosh_mole", b["C2"] - .14, -22); s("coracao", b["C2"] + .1, -20, -4); s("quebra", ac, -16, -5)
olhar("D1", "Terceira"); dt = w("D1", "deita") + .05; s("whoosh_mole", dt - .26, -21); s("terra", dt, -14, -4, True); s("boing", dt + .1, -22); s("freada", w("D1", "trava") - .05, -22)
nc = w("D2", "não"); s("whoosh_mole", b["D2"] - .14, -22); s("buzina", b["D2"] + .1, -24); s("motor", nc - .2, -18); s("vapor", nc, -20); s("motor", w("D2", "viagem") - .55, -20); s("tum", w("D2", "viagem") - .05, -18, -5, True)
va, fa = w("D3", "vara"), w("D3", "fala"); s("whoosh_mole", b["D3"] - .12, -22); vara(va, -12.5); s("boom", va + .02, -18, -5, True); s("riser", fa - 1.4, -20); s("luz", fa + .02, -14, -4); s("zurro", fa + .08, -21, -4)
# ---- pausa do EU QUERO ----
s("whoosh_mole", b["Q1"] - .16, -21); s("tapa", b["Q1"] + .14, -21, -5, True); cm, qr = w("Q1", "Comenta"), w("Q1", "QUERO"); s("whoosh", cm - .2, -21)
for i in range(8): s("casco", cm + .1 + (qr + .2 - cm) * (i + .5) / 8, -24, -4, True)
s("pop", qr + .42, -17, -5, True); s("notificacao", w("Q1", "eu", 2) - .02, -19)
s("whoosh_mole", w("Q1", "Bíblia") - .1, -22); s("whoosh_mole", w("Q1", "conversa") - .12, -22); s("whoosh_mole", w("Q1", "e") - .12, -22); s("ding", w("Q1", "e") + .42, -19)
# ---- ela fala; os olhos se abrem; o anjo ----
s("whoosh_mole", b["E1"] - .16, -22); s("susto", b["E1"] + .1, -21); s("pop", w("E1", "o"), -20, -5, True); s("whoosh_mole", w("E1", "pra") - .16, -23)
for t in (w("E1", "me"), w("E1", "bater"), w("E1", "três")): s("pop", t, -17, -4, True); s("tum", t, -21, -5, True)
ab, an = w("E2", "abriu"), w("E3", "anjo"); s("whoosh_mole", b["E2"] - .16, -22); s("coral", ab, -18, -5); s("saca", w("E2", "olhos") + .1, -18, -4); s("riser", an - 1.36, -18)
s("asas", b["E3"] - .1, -16, -4); s("luz", an - .02, -13, -4); s("coro", an, -16, -5); s("golpe", w("E3", "espada"), -17, -4, True); s("carimbo", w("E3", "espada") + .3, -20, -5, True)
for t in (b["E4"] - .2, w("E4", "desviasse") - .12, w("E4", "três") - .14): s("whoosh", t - .04, -21); s("golpe", t + .36, -17, -4, True)
el = w("E4", "ele"); s("whoosh_mole", el - .2, -22); s("baque", el + .1, -18, -5, True)
# ---- a vaga, o namoro, o carro → livramento ----
s("whoosh_mole", b["F1"] - .3, -22); s("slam", b["F1"] + .2, -14, -4, True); s("terra", b["F1"] + .22, -18, -5, True)
s("whoosh_mole", b["F2"] - .36, -22); s("susto", b["F2"] + .06, -17, -4); s("whoosh", b["F2"], -21)
s("whoosh_mole", b["F3"] - .36, -22); s("racha", b["F3"] + .02, -16, -4); s("quebra", b["F3"] + .25, -19, -4)
lv = w("F4", "Era"); s("luz", lv - .05, -14, -4); s("coral", lv, -17, -5); s("asas", lv - .15, -21); s("carimbo", w("F4", "livramento") + .06, -17, -5, True)
f5 = b["F5"]; s("whoosh", f5 - .16, -21); s("notificacao", f5 + .3, -20); s("notificacao", f5 + .8, -21); s("pop", w("F5", "chorando"), -18, -5, True); s("pop", w("F5", "livramento") - .25, -19, -5, True); s("notificacao", w("F5", "livramento") + .55, -20)
s("whoosh_mole", FIM - .42, -22)
json.dump({"musica": {"origem": "composição própria em MIDI (tools/musica_livramento19.py) com o soundfont FluidR3 GM; sem crédito"}, "sfx": {}, "sfx_origem": "acervo dos episódios anteriores + síntese local (tools/som_livramento19.py)",
    "mix": {"musica_fala_db": -18.5, "musica_silencio_db": -11.5, "fade_final_s": .05, "camas": [], "batidas": sorted(B, key=lambda x: x["t"])}}, open(EP + "som.json", "w"), ensure_ascii=False, indent=1)
print(len(B), "efeitos")
if "previa" in sys.argv:
    import numpy as np
    SR = 48000; N = round(FIM * SR); db = lambda v: 10 ** (v / 20)
    def le(p): return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2)
    m = np.zeros((N, 2), np.float32); x = le(A + "musica.mp3")[:N]; m[:len(x)] = x; m *= db(-19) / np.sqrt(np.mean(m ** 2)); som = {}
    for h in B:
        x = som.setdefault(h["sfx"], le(X + h["sfx"] + ".mp3")); k = int(h["t"] * SR) - (int(np.argmax(np.abs(x).max(1))) if h["alinha"] else 0); y = x[max(0, -k):]; k = max(0, k); y = y[:N - k]; m[k:k + len(y)] += y * db(h["pico"] + 3) / (np.abs(x).max() + 1e-9)
    pcm = (np.clip(m, -1, 1) * 32767).astype("<i2").tobytes(); en = ["ffmpeg", "-y", "-hide_banner", "-f", "s16le", "-ar", str(SR), "-ac", "2", "-i", "-"]
    r = subprocess.run(en + ["-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], input=pcm, capture_output=True).stderr.decode(); g = -14 - float(json.loads(r[r.rindex("{"):r.rindex("}") + 1])["input_i"])
    subprocess.run(en + ["-af", f"volume={g:.2f}dB,alimiter=limit=0.82:attack=3:release=60:level=0", "out/previa-19.wav"], input=pcm, capture_output=True, check=True); print("out/previa-19.wav ganho", round(g, 2))
