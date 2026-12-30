"""Efeitos do curto 23: recorta do acervo (sem gastar crédito) e escreve som.json preso às palavras.
Uso: python3 tools/som_2027_23.py  &&  python3 tools/mix.py episodios/curto-23-2027"""
import json, os, subprocess
EP = "episodios/curto-23-2027/"; A = EP + "audio/"; X = A + "sfx/"; os.makedirs(X, exist_ok=True)
W = json.load(open(A + "words.json")); b = {k["id"]: k["start"] for k in W["blocks"]}; FIM = W["total"]
def w(bl, t, n=1): return [x["start"] for x in W["words"] if x["block"] == bl and x["text"].strip(".,:!?").lower() == t.lower()][n - 1]
def ff(*a): subprocess.run(["ffmpeg", "-v", "error", "-y", *a], check=True)
def corta(nome, src, ini=0, dur=None, ent=.005, sai=.2):
    p = f"episodios/{src[0]}/audio/sfx/{src[1]}.mp3"; d = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p])); dur = min(dur or d, d - ini); sai = min(sai, dur / 2)
    ff("-ss", str(ini), "-t", str(dur), "-i", p, "-af", f"afade=t=in:d={ent},afade=t=out:st={max(0, dur - sai)}:d={sai}", "-b:a", "192k", X + nome + ".mp3")
E43, E44, C16 = "43-deus-nao-aguenta-calado", "44-tatuagem", "curto-16-fornalha"
for n, a in {"whoosh": ((C16, "whoosh"),), "whoosh_mole": ((C16, "whoosh_mole"),), "tum": ((E43, "tum"),), "pop": ((E43, "pop"),), "carimbo": ((E43, "carimbo"),), "slam": ((E43, "slam"), 0, .9), "boom": ((C16, "boom"),), "boing": ((E43, "boing"),), "susto": ((E43, "susto"),), "ding": ((E43, "ding"),), "luz": ((E43, "impacto_luz"),),
    "coral": ((E43, "coral_brilho"), 0, 1.9, .02, .7), "brilho": ((E44, "brilho_roupa"), 0, 1.3, .01, .6), "risco_disco": ((E43, "risco_disco"), 0, .7, .005, .15), "povo": (("06-miguel-vs-diabo", "multidao"), 0, 2.0, .1, .5), "coracao": ((E43, "coracao"), 0, 1.0), "pano": (("11-coisas-que-deus-odeia", "pano"),), "tapa": ((E43, "tapa"),), "notificacao": ((E43, "notificacao"),),
    "zum": ((E44, "zumbido"), 0, 1.0, .02, .1), "zum_longo": ((E44, "zumbido"), 0, 1.9, .05, .4), "poof": ((E44, "poof"),), "marca": ((E44, "marca_texto"), 0, .8, .01, .2), "arranca": ((E44, "papel_arranca"), 0, .7, .005, .2), "snip": ((E44, "snip"), 0, .7, .005, .2), "gravar": ((E44, "gravar"), 0, 1.3, .02, .3), "choro": ((E44, "choro"), 0, .9, .03, .3), "pagina": ((E44, "pagina"), 0, .7, .01, .2), "risadinha": ((E44, "risadinha"),), "porta": ((E43, "porta"),), "porta_abre": (("curto-15-ceia-perfeita", "porta_abre"), 0, .9), "despertador": (("curto-20-oracoes", "despertador"), 0, .8, .005, .15), "queda": (("curto-20-oracoes", "queda"),)}.items(): corta(n, *a)
B = []
def s(sfx, t, pico, duck=-6, al=False): B.append({"sfx": sfx, "t": round(max(0, t), 3), "pico": pico, "alinha": al, "duck": duck})
def car(t, p=-18): s("carimbo", t, p, -5, True)
def tum(t, p=-17): s("tum", t, p, -5, True)
def pop(t, p=-18): s("pop", t, p, -5, True)
def vira(t): s("whoosh_mole", t - .1, -22)
def bate(t): s("whoosh", t - .24, -20); s("porta", t - .02, -13); s("slam", t, -16, -5, True); s("boing", t + .08, -19)
# ---- gancho: a folha descola, o ano corre, a mão fecha ----
s("pagina", 0, -19, -4); do, it, ba = w("G1", "dois") - .1, w("G1", "inteiro") + .55, w("G1", "não") + .02
for i in range(12): s("pagina", do + i * (it - do) / 12, -23 if i % 2 else -21, -4)
s("whoosh", ba - .32, -18); s("slam", ba, -12.5, -5, True); s("boom", ba, -17, -5, True); s("susto", ba + .1, -19); s("boing", ba + .3, -20)
vira(T_ := b["G2"]); pop(T_ + .02); pop(T_ + .2); pop(T_ + .4); vira(w("G2", "terceira")); s("brilho", w("G2", "contou") - .1, -21); car(w("G2", "contou")); car(w("G2", "ouviu"), -20)
# ---- 1: o caminho ----
s("whoosh", b["A1"] - .18, -21); [pop(b["A1"] + .02 + i * .16, -20) for i in range(3)]; car(w("A1", "caminho"), -16); vira(b["A2"]); s("luz", b["A2"] - .02, -21); v = w("A2", "vai"); tum(v, -15); s("brilho", v, -21); vira(w("A2", "E")); s("susto", w("A2", "E") + .02, -22)
[pop(w("A2", "E") + .44 + i * .18, -20) for i in range(3)]; vira(b["A3"]); car(w("A3", "setenta"), -19); s("pagina", w("A3", "sem") - .06, -22); car(w("A3", "endereço"), -19); vira(w("A3", "Imagina")); s("pano", w("A3", "Imagina"), -22); tum(w("A3", "Sara"), -14.5); s("risadinha", w("A3", "Sara") + .24, -24)
# ---- 2: o buraco ----
s("whoosh", b["B1"] - .18, -21); s("boom", w("B1", "buraco"), -17, -5, True); car(w("B1", "buraco"), -18); vira(b["B2"]); s("coral", b["B2"], -24); s("pano", w("B2", "curvando") - .06, -20); vira(w("B2", "Só")); tum(w("B2", "poço"), -16); vira(w("B2", "E")); car(w("B2", "irmãos"), -19)
j, c = w("B2", "jogar") + .06, w("B2", "dentro") + .16; s("tapa", j, -13, -5, True); s("whoosh", j + .04, -18); s("boom", c, -13.5, -5, True); s("pano", c + .1, -20); s("risadinha", c + .2, -23)
vira(b["B3"]); s("porta_abre", b["B3"] - .05, -20); s("susto", w("B3", "você") - .2, -21); bate(w("B3", "casa") + .2)
# ---- o convite ----
cm = w("Q1", "comenta"); s("whoosh_mole", b["Q1"] - .16, -21); s("tum", b["Q1"] + .22, -17, -5, True); s("whoosh", cm - .24, -21); s("carimbo", cm + .02, -18, -5, True); s("pop", w("Q1", "EU") + .04, -18, -5, True); cv = w("Q1", "conversa") - .14
s("whoosh_mole", cv - .04, -22); s("pop", cv + .46, -18, -5, True); s("pop", w("Q1", "personagens") + .36, -18, -5, True); s("whoosh_mole", w("Q1", "Você") - .12, -22); s("pop", w("Q1", "Você") + .12, -18, -5, True); s("whoosh_mole", w("Q1", "Aprofunde") - .14, -22); s("pop", w("Q1", "Aprofunde") + .08, -18, -5, True); s("whoosh_mole", w("Q1", "e") - .14, -22); s("pop", w("Q1", "e") + .08, -18, -5, True); s("ding", w("Q1", "quiz") + .3, -17)
# ---- 3: a que ele já contou ----
s("whoosh", b["C1"] - .16, -20); t = w("C1", "já") + .05; s("risco_disco", t - .06, -18, -4); pop(t, -17); car(w("C1", "contou"), -18); vira(b["C2"]); s("pagina", b["C2"], -22); car(w("C2", "acontecer"), -19); vira(w("C2", "Ele")); a = w("C2", "quem") - .05
s("pagina", a - .04, -17, -4); s("luz", a, -15.5); s("coral", a + .1, -20); s("whoosh_mole", b["V1"] - .16, -22); s("brilho", w("V1", "todos") - .04, -21)
vira(b["C3"]); pop(w("C3", "Todos")); pop(w("C3", "boleto") - .1); s("susto", w("C3", "boleto"), -23); pop(w("C3", "segunda-feira") - .1); s("despertador", w("C3", "segunda-feira") - .06, -19, -4)
# ---- a resposta ----
vira(b["D1"]); car(w("D1", "mapa"), -20); s("luz", w("D1", "mas") - .08, -20); car(w("D1", "sozinho"), -18); s("queda", w("D1", "José") - .05, -20); s("boom", w("D1", "buraco"), -15, -5, True); s("luz", w("D1", "Deus") - .15, -16.5); s("coral", w("D1", "Deus") - .05, -22); car(w("D1", "ele"), -19)
s("whoosh", w("D2", "para") - .16, -19); tum(w("D2", "para") + .2, -18); s("whoosh_mole", w("D2", "espiar"), -21); car(w("D2", "inteiro"), -19); vira(w("D2", "Hoje")); pop(w("D2", "Hoje")); r = w("D2", "abre") + .05; s("arranca", r - .02, -14.5, -4); s("brilho", r + .1, -18); s("risadinha", r + .5, -24)
# ---- o envio: o pastor cai, a ovelha volta a espiar ----
f = w("F1", "sete") + .42; vira(b["F1"]); s("choro", w("F1", "sofrendo") - .1, -22); car(w("F1", "dezembro"), -19); s("boing", f, -16); s("whoosh", f + .04, -18); tum(f + .1, -15); s("susto", f + .06, -21); s("risadinha", f + .4, -20); s("boom", f + .75, -19, -5, True); s("pagina", FIM - .34, -20, -4)
json.dump({"musica": {"origem": "composição própria em MIDI (tools/musica_2027_23.py) com o soundfont FluidR3 GM; sem crédito"}, "sfx": {}, "sfx_origem": "acervo dos episódios anteriores + síntese local (tools/som_2027_23.py)",
    "mix": {"musica_fala_db": -15.5, "musica_silencio_db": -7.5, "fade_final_s": .05, "camas": [], "batidas": sorted(B, key=lambda x: x["t"])}}, open(EP + "som.json", "w"), ensure_ascii=False, indent=1)
print(len(B), "efeitos")
