"""Efeitos do curto 24: recorta do acervo (sem gastar crédito) e escreve som.json preso às palavras.
Uso: python3 tools/som_irmao24.py  &&  python3 tools/mix.py episodios/curto-24-irmao"""
import json, os, subprocess
EP = "episodios/curto-24-irmao/"; A = EP + "audio/"; X = A + "sfx/"; os.makedirs(X, exist_ok=True)
W = json.load(open(A + "words.json")); b = {k["id"]: k["start"] for k in W["blocks"]}; FIM = W["total"]
def w(bl, t, n=1): return [x["start"] for x in W["words"] if x["block"] == bl and x["text"].strip(".,:!?").lower() == t.lower()][n - 1]
def ff(*a): subprocess.run(["ffmpeg", "-v", "error", "-y", *a], check=True)
def corta(nome, src, ini=0, dur=None, ent=.005, sai=.2):
    p = f"episodios/{src[0]}/audio/sfx/{src[1]}.mp3"; d = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p])); dur = min(dur or d, d - ini); sai = min(sai, dur / 2)
    ff("-ss", str(ini), "-t", str(dur), "-i", p, "-af", f"afade=t=in:d={ent},afade=t=out:st={max(0, dur - sai)}:d={sai}", "-b:a", "192k", X + nome + ".mp3")
E43, E44, C16 = "43-deus-nao-aguenta-calado", "44-tatuagem", "curto-16-fornalha"
for n, a in {"whoosh": ((C16, "whoosh"),), "whoosh_mole": ((C16, "whoosh_mole"),), "tum": ((E43, "tum"),), "pop": ((E43, "pop"),), "carimbo": ((E43, "carimbo"),), "slam": ((E43, "slam"), 0, .9), "boom": ((C16, "boom"),), "boing": ((E43, "boing"),), "susto": ((E43, "susto"),), "ding": ((E43, "ding"),), "luz": ((E43, "impacto_luz"),),
    "coral": ((E43, "coral_brilho"), 0, 1.9, .02, .7), "brilho": ((E44, "brilho_roupa"), 0, 1.3, .01, .6), "risco_disco": ((E43, "risco_disco"), 0, .7, .005, .15), "povo": (("06-miguel-vs-diabo", "multidao"), 0, 2.0, .1, .5), "coracao": ((E43, "coracao"), 0, 1.0), "pano": (("11-coisas-que-deus-odeia", "pano"),), "tapa": ((E43, "tapa"),), "notificacao": ((E43, "notificacao"),),
    "zum": ((E44, "zumbido"), 0, 1.0, .02, .1), "zum_longo": ((E44, "zumbido"), 0, 1.9, .05, .4), "poof": ((E44, "poof"),), "marca": ((E44, "marca_texto"), 0, .8, .01, .2), "arranca": ((E44, "papel_arranca"), 0, .7, .005, .2), "snip": ((E44, "snip"), 0, .7, .005, .2), "gravar": ((E44, "gravar"), 0, 1.3, .02, .3), "choro": ((E44, "choro"), 0, .9, .03, .3), "pagina": ((E44, "pagina"), 0, .7, .01, .2), "risadinha": ((E44, "risadinha"),), "porta": ((E43, "porta"),), "porta_abre": (("curto-15-ceia-perfeita", "porta_abre"), 0, .9), "despertador": (("curto-20-oracoes", "despertador"), 0, .8, .005, .15), "queda": (("curto-20-oracoes", "queda"),), "mugido": (("11-coisas-que-deus-odeia", "mugido"), 0, 1.0, .02, .3), "moedas": (("05-o-que-o-diabo-nao-pode", "moedas"), 0, 1.0, .01, .3), "fogo": (("07-juizo-final", "fogo"), 0, 2.2, .1, .5), "martelo": (("04-como-vai-ser-o-ceu", "martelo"), 0, .4, .003, .1), "trovao": (("04-como-vai-ser-o-ceu", "trovao_suave"), 0, 1.4, .05, .5), "tilintar": (("04-como-vai-ser-o-ceu", "tilintar"), 0, .8, .01, .3), "corrida": (("03-davi-golias", "passos_corrida"), 0, 1.0, .02, .2), "parou": (("curto-21-musica", "parou"),)}.items(): corta(n, *a)
B = []
def s(sfx, t, pico, duck=-6, al=False): B.append({"sfx": sfx, "t": round(max(0, t), 3), "pico": pico, "alinha": al, "duck": duck})
def car(t, p=-18): s("carimbo", t, p, -5, True)
def tum(t, p=-17): s("tum", t, p, -5, True)
def pop(t, p=-18): s("pop", t, p, -5, True)
def vira(t): s("whoosh_mole", t - .1, -22)
# ---- gancho: o puxa-puxa da herança, o dinheiro voando, o churrasco ----
v, t, e, c = w("G1", "vivo"), w("G1", "Torrou") - .08, w("G1", "E") - .08, w("G1", "churrasco")
s("pano", 0, -18, -4); s("tilintar", .3, -21); s("pano", .75, -20); s("susto", v, -17); car(v, -17); s("whoosh", t - .16, -18); s("moedas", t + .05, -16.5); car(w("G1", "tudo"), -16); vira(e); s("fogo", e, -21); s("povo", c - .05, -20); car(c, -14.5)
vira(b["G2"]); pop(b["G2"] + .04, -17); tum(w("G2", "errado"), -15)
# ---- eu fiquei ----
vira(b["A1"]); x = w("A1", "eu", 2); s("whoosh_mole", x - .1, -21); [s("pagina", x + i * .12, -21, -4) for i in range(4)]; car(w("A1", "boleto"), -20); vira(w("A1", "levava")); s("boing", w("A1", "pai"), -23); y = w("A1", "consertava"); s("trovao", y - .1, -20); s("martelo", y + .3, -19); s("martelo", w("A1", "telhado"), -16)
vira(b["A2"]); pop(b["A2"] + .7, -18); n0 = w("A2", "Nenhuma"); s("boom", n0, -15, -5, True); car(n0, -14.5); vira(w("A2", "Nem")); s("choro", w("A2", "espetinho") + .2, -22)
# ---- a festa ----
vira(b["B1"]); s("susto", w("B1", "escuto") + .1, -21); s("risadinha", w("B1", "música") + .1, -25); pop(w("B1", "Que"), -17); s("whoosh", b["B2"] - .16, -19); car(b["B2"] + .02, -18); car(w("B2", "voltou"), -15); s("povo", w("B2", "voltou") + .1, -21)
vira(b["B3"]); s("brilho", w("B3", "roupa") - .1, -19); car(w("B3", "pai"), -19); vira(w("B3", "E")); s("ding", w("B3", "anel"), -16); s("brilho", w("B3", "anel") + .1, -20)
# ---- do lado de fora: quase silêncio ----
s("whoosh_mole", b["C1"] - .1, -22); s("parou", b["C1"] + .02, -23); s("porta_abre", w("C1", "E") - .05, -19); vira(b["C2"]); vira(w("C2", "E")); s("coracao", w("C2", "E") + .2, -21); s("choro", w("C2", "mim") + .35, -23)
# ---- a virada ----
s("arranca", b["N1"] - .06, -14, -4); s("luz", b["N1"] + .1, -18); car(w("N1", "anos"), -15); vira(w("N1", "O")); s("mugido", w("N1", "novilho") + .1, -15); car(w("N1", "novilho"), -18); vira(w("N1", "E")); s("coral", w("N1", "Jesus") - .05, -19); car(w("N1", "Jesus"), -17)
vira(b["N2"]); s("whoosh_mole", w("N2", "Quase") - .05, -20)
# ---- o convite ----
cm = w("Q1", "comenta"); s("risco_disco", b["Q1"] - .1, -19, -4); s("whoosh", cm - .24, -21); s("carimbo", cm + .02, -18, -5, True); s("pop", w("Q1", "EU") + .04, -18, -5, True); cv = w("Q1", "conversa") - .14
s("whoosh_mole", cv - .04, -22); s("pop", cv + .46, -18, -5, True); s("pop", w("Q1", "personagens") + .36, -18, -5, True); s("whoosh_mole", w("Q1", "Você") - .12, -22); s("pop", w("Q1", "Você") + .12, -18, -5, True); s("whoosh_mole", w("Q1", "Aprofunde") - .14, -22); s("pop", w("Q1", "Aprofunde") + .08, -18, -5, True); s("whoosh_mole", w("Q1", "e") - .14, -22); s("pop", w("Q1", "e") + .08, -18, -5, True); s("ding", w("Q1", "quiz") + .3, -17)
# ---- a resposta ----
s("whoosh_mole", b["P1"] - .14, -21); vira(w("P1", "Tudo")); car(w("P1", "teu"), -17); s("brilho", w("P1", "teu"), -21); vira(b["N3"]); s("luz", w("N3", "Deus") - .05, -16); car(w("N3", "Deus"), -18); vira(w("N3", "E")); s("porta", w("N3", "saiu") - .2, -19); s("porta", w("N3", "duas") - .1, -18); car(w("N3", "duas"), -18)
s("corrida", b["N4"] - .02, -18); s("pano", w("N4", "abraçar"), -17); tum(w("N4", "abraçar") + .1, -18); s("coral", w("N4", "abraçar") + .1, -24); s("corrida", w("N4", "Outra") - .02, -19); s("pano", w("N4", "buscar"), -17); tum(w("N4", "buscar") + .1, -18); s("coracao", w("N4", "buscar") + .3, -21)
vira(b["N5"]); s("pagina", w("N5", "parou"), -18, -4); vira(w("N5", "Ninguém")); pop(w("N5", "se") - .1, -17)
# ---- o envio ----
vira(b["F1"]); car(w("F1", "entrava"), -16); s("whoosh", w("F1", "Manda") - .2, -20); s("povo", w("F1", "segura"), -23); s("boom", w("F1", "costas"), -17, -5, True); s("boing", w("F1", "costas") + .1, -20); s("pano", FIM - .2, -20, -4)
json.dump({"musica": {"origem": "composição própria em MIDI (tools/musica_irmao24.py) com o soundfont FluidR3 GM; sem crédito"}, "sfx": {}, "sfx_origem": "acervo dos episódios anteriores + síntese local (tools/som_irmao24.py)",
    "mix": {"musica_fala_db": -15.5, "musica_silencio_db": -7.5, "fade_final_s": .05, "camas": [], "batidas": sorted(B, key=lambda x: x["t"])}}, open(EP + "som.json", "w"), ensure_ascii=False, indent=1)
print(len(B), "efeitos")
