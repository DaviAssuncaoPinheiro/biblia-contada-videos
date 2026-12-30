"""Efeitos do curto 22: recorta do acervo (sem gastar crédito) e escreve som.json preso às palavras.
Uso: python3 tools/som_tatuagem22.py  &&  python3 tools/mix.py episodios/curto-22-tatuagem"""
import json, os, subprocess
EP = "episodios/curto-22-tatuagem/"; A = EP + "audio/"; X = A + "sfx/"; os.makedirs(X, exist_ok=True)
W = json.load(open(A + "words.json")); b = {k["id"]: k["start"] for k in W["blocks"]}; FIM = W["total"]
def w(bl, t, n=1): return [x["start"] for x in W["words"] if x["block"] == bl and x["text"].strip(".,:!?").lower() == t.lower()][n - 1]
def ff(*a): subprocess.run(["ffmpeg", "-v", "error", "-y", *a], check=True)
def corta(nome, src, ini=0, dur=None, ent=.005, sai=.2):
    p = f"episodios/{src[0]}/audio/sfx/{src[1]}.mp3"; d = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p])); dur = min(dur or d, d - ini); sai = min(sai, dur / 2)
    ff("-ss", str(ini), "-t", str(dur), "-i", p, "-af", f"afade=t=in:d={ent},afade=t=out:st={max(0, dur - sai)}:d={sai}", "-b:a", "192k", X + nome + ".mp3")
E43, E44, C16 = "43-deus-nao-aguenta-calado", "44-tatuagem", "curto-16-fornalha"
for n, a in {"whoosh": ((C16, "whoosh"),), "whoosh_mole": ((C16, "whoosh_mole"),), "tum": ((E43, "tum"),), "pop": ((E43, "pop"),), "carimbo": ((E43, "carimbo"),), "slam": ((E43, "slam"), 0, .9), "boom": ((C16, "boom"),), "boing": ((E43, "boing"),), "susto": ((E43, "susto"),), "ding": ((E43, "ding"),), "luz": ((E43, "impacto_luz"),),
    "coral": ((E43, "coral_brilho"), 0, 1.9, .02, .7), "brilho": ((E44, "brilho_roupa"), 0, 1.3, .01, .6), "risco_disco": ((E43, "risco_disco"), 0, .7, .005, .15), "povo": (("06-miguel-vs-diabo", "multidao"), 0, 2.0, .1, .5), "coracao": ((E43, "coracao"), 0, 1.0), "pano": (("11-coisas-que-deus-odeia", "pano"),), "tapa": ((E43, "tapa"),), "notificacao": ((E43, "notificacao"),),
    "zum": ((E44, "zumbido"), 0, 1.0, .02, .1), "zum_longo": ((E44, "zumbido"), 0, 1.9, .05, .4), "poof": ((E44, "poof"),), "marca": ((E44, "marca_texto"), 0, .8, .01, .2), "arranca": ((E44, "papel_arranca"), 0, .7, .005, .2), "snip": ((E44, "snip"), 0, .7, .005, .2), "gravar": ((E44, "gravar"), 0, 1.3, .02, .3), "choro": ((E44, "choro"), 0, .9, .03, .3), "pagina": ((E44, "pagina"), 0, .7, .01, .2), "risadinha": ((E44, "risadinha"),)}.items(): corta(n, *a)
B = []
def s(sfx, t, pico, duck=-6, al=False): B.append({"sfx": sfx, "t": round(max(0, t), 3), "pico": pico, "alinha": al, "duck": duck})
# ---- gancho: a maquininha; o pastor brota ----
pe = w("G1", "pecado"); s("zum", 0, -24, -2); s("risco_disco", pe - .12, -14.5, -4); s("boing", pe - .04, -22); s("tum", pe + .06, -15, -5, True); s("susto", pe + .1, -20); s("pano", pe + .24, -21)
s("whoosh_mole", b["G2"] - .22, -22)
for t in (b["G2"] - .06, w("G2", "marcas"), w("G2", "Bíblia")): s("pop", t + .08, -18, -5, True)
s("whoosh", w("G2", "E") - .16, -21); s("luz", w("G2", "Deus") - .06, -18); s("carimbo", w("G2", "terceira"), -20, -5, True)
# ---- 1: o versículo ----
s("pagina", b["A1"] - .16, -20); s("carimbo", b["A1"] + .08, -18, -6, True); s("brilho", w("A1", "versículo"), -24); s("whoosh_mole", b["A2"] - .16, -22); s("marca", w("A2", "não") - .04, -20); s("pano", w("A2", "Tá") + .02, -20); s("tum", w("A2", "mesmo"), -17, -5, True)
s("pagina", b["A3"] - .1, -21); s("arranca", w("A3", "linha") + .1, -15.5, -4); s("marca", w("A3", "não") - .02, -20); s("whoosh_mole", w("A3", "E") - .16, -22); s("snip", w("A3", "E") + .12, -20); s("snip", w("A3", "E") + .42, -21); nm = w("A3", "não", 2); s("susto", nm - .04, -20); s("carimbo", nm, -18, -5, True); s("notificacao", w("A3", "grupo") - .06, -19); s("risadinha", nm + .5, -24)
# ---- 2: Caim ----
s("whoosh", b["B1"] - .18, -21); s("carimbo", b["B1"] + .08, -18, -6, True); s("brilho", w("B1", "Caim") - .2, -21); s("whoosh_mole", b["B2"] - .16, -22); s("tum", w("B2", "matou"), -18, -5, True); mr = w("B2", "marca"); s("whoosh_mole", w("B2", "Deus") - .16, -22); s("luz", mr - .06, -16); s("tum", mr, -16, -5, True)
s("povo", w("B2", "Todo") - .1, -23, -4); s("carimbo", w("B2", "castigo"), -17, -5, True); pr, en = w("B3", "proteção") + .12, w("B3", "encostar") + .1; s("brilho", b["B3"] - .05, -21); s("whoosh", pr - .22, -20); s("slam", pr, -14, -5, True); s("boing", pr + .06, -18); s("whoosh", en - .3, -21); s("tum", en, -14, -5, True); s("boing", en + .02, -17)
# ---- o convite ----
cm = w("Q1", "comenta"); s("whoosh_mole", b["Q1"] - .16, -21); s("tum", b["Q1"] + .22, -17, -5, True); s("whoosh", cm - .24, -21); s("carimbo", cm + .02, -18, -5, True); s("pop", w("Q1", "EU") + .04, -18, -5, True); cv = w("Q1", "conversa") - .14
s("whoosh_mole", cv - .04, -22); s("pop", cv + .46, -18, -5, True); s("pop", w("Q1", "personagens") + .36, -18, -5, True); s("whoosh_mole", w("Q1", "Você") - .12, -22); s("pop", w("Q1", "Você") + .12, -18, -5, True); s("whoosh_mole", w("Q1", "Aprofunde") - .14, -22); s("pop", w("Q1", "Aprofunde") + .08, -18, -5, True); s("whoosh_mole", w("Q1", "e") - .14, -22); s("pop", w("Q1", "e") + .08, -18, -5, True); s("ding", w("Q1", "quiz") + .3, -17)
# ---- 3: a mão de Deus ----
s("whoosh", b["C1"] - .16, -20); s("carimbo", b["C1"] + .1, -17, -6, True); s("luz", w("C1", "Deus") - .06, -18); s("whoosh_mole", b["C2"] - .16, -22); s("zum_longo", b["C2"], -25, -2); s("coracao", w("C2", "nome"), -22); s("whoosh_mole", w("C2", "Acaba") - .16, -22); s("arranca", w("C2", "namoro") - .04, -17, -4); s("choro", w("C2", "namoro") + .1, -23)
dr = w("C2", "dragão") - .04; s("whoosh_mole", w("C2", "E") - .14, -22); s("poof", dr - .02, -13.5, -5); s("tum", dr, -16, -5, True); s("risadinha", dr + .3, -23); s("whoosh", b["C3"] - .16, -21); s("luz", b["V1"] - .12, -16); s("coral", b["V1"] - .02, -21); vo = w("V1", "você"); s("gravar", vo - .05, -20); s("carimbo", w("V1", "palma") + .25, -16, -5, True)
fo = w("C4", "cobriu") + .04; s("carimbo", b["C4"] + .06, -18, -5, True); s("whoosh", w("C4", "E") - .12, -20); s("boom", fo, -14, -5, True); s("luz", fo - .04, -17); s("whoosh", fo + .1, -21)
# ---- a resposta ----
s("whoosh_mole", b["D1"] - .16, -22); s("susto", w("D1", "pecado") - .04, -20); s("carimbo", w("D1", "pecado"), -18, -5, True); s("whoosh_mole", b["D2"] - .16, -22); s("povo", b["D2"], -24, -4); s("tum", w("D2", "luto"), -18, -5, True); s("tum", w("D2", "deuses"), -16, -5, True); s("whoosh_mole", w("D2", "Não") - .16, -21); s("pop", w("D2", "florzinha"), -17, -5, True); s("brilho", w("D2", "florzinha") + .04, -20); s("risadinha", w("D2", "prima"), -24)
nf = w("D3", "não") - .02; s("whoosh", b["D3"] - .1, -20); s("tum", b["D3"] + .28, -17, -5, True); s("zum", w("D3", "ficou"), -24, -2); s("tapa", nf, -12.5, -5, True); s("slam", nf + .01, -17, -5, True); s("risco_disco", nf + .02, -20, -4); s("whoosh", nf + .08, -22)
nj = w("D4", "não") - .02; s("whoosh_mole", b["D4"] - .16, -22); s("zum", b["D4"], -24, -2); s("whoosh", nj - .24, -20); s("tapa", nj, -12, -5, True); s("boom", nj + .01, -16, -5, True); s("whoosh", nj + .08, -22)
# ---- o envio: João, dragão e o segredo do pastor ----
jo, dd = w("F1", "João"), w("F1", "dragão"); sg = dd + .62; s("whoosh_mole", b["F1"] - .16, -22); s("pano", jo - .1, -18); s("whoosh_mole", w("F1", "embaixo") - .04, -22); s("tum", dd, -17, -5, True); s("poof", dd - .02, -19); s("risadinha", dd + .16, -21)
s("boing", sg - .02, -16); s("pop", sg + .06, -15, -5, True); s("susto", sg + .1, -19); s("pano", sg + .6, -16); s("tum", sg + .74, -17, -5, True); s("risadinha", sg + .5, -23); s("whoosh_mole", FIM - .42, -22); s("zum", FIM - .2, -25, -2)
json.dump({"musica": {"origem": "composição própria em MIDI (tools/musica_tatuagem22.py) com o soundfont FluidR3 GM; sem crédito"}, "sfx": {}, "sfx_origem": "acervo dos episódios anteriores + síntese local (tools/som_tatuagem22.py)",
    "mix": {"musica_fala_db": -15.5, "musica_silencio_db": -7.5, "fade_final_s": .05, "camas": [], "batidas": sorted(B, key=lambda x: x["t"])}}, open(EP + "som.json", "w"), ensure_ascii=False, indent=1)
print(len(B), "efeitos")
