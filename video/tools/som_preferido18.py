"""Efeitos do curto 18: recorta do acervo (sem gastar crédito), sintetiza chacoalho/tecla e escreve som.json preso às palavras.
Uso: python3 tools/som_preferido18.py  &&  python3 tools/mix.py episodios/curto-18-preferido"""
import json, os, subprocess
EP = "episodios/curto-18-preferido/"; A = EP + "audio/"; X = A + "sfx/"; os.makedirs(X, exist_ok=True)
W = json.load(open(A + "words.json")); b = {k["id"]: k["start"] for k in W["blocks"]}; FIM = W["total"]
def w(bl, t, n=1): return [x["start"] for x in W["words"] if x["block"] == bl and x["text"].strip(".,:!?").lower() == t.lower()][n - 1]
def ff(*a): subprocess.run(["ffmpeg", "-v", "error", "-y", *a], check=True)
def corta(nome, src, ini=0, dur=None, ent=.005, sai=.2):
    p = f"episodios/{src[0]}/audio/sfx/{src[1]}.mp3"; d = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p])); dur = min(dur or d, d - ini)
    ff("-ss", str(ini), "-t", str(dur), "-i", p, "-af", f"afade=t=in:d={ent},afade=t=out:st={max(0, dur - sai)}:d={sai}", "-b:a", "192k", X + nome + ".mp3")
E43, E9, E11, C15, C16 = "43-deus-nao-aguenta-calado", "09-nao-tenha-medo", "11-coisas-que-deus-odeia", "curto-15-ceia-perfeita", "curto-16-fornalha"
for n, a in {"whoosh": ((C16, "whoosh"),), "whoosh_mole": ((C16, "whoosh_mole"),), "tum": ((E43, "tum"),), "pop": ((E43, "pop"),), "carimbo": ((E43, "carimbo"),), "slam": ((E43, "slam"), 0, .9), "boom": ((C16, "boom"),), "terra": ((E43, "impacto_terra"), 0, 1.3), "boing": ((E43, "boing"),),
    "susto": ((E43, "susto"),), "pano": ((E11, "pano"),), "splash": ((E43, "splash"), 0, .8), "apagar": ((E11, "apagar"), 0, .6), "tilintar": ((E43, "tilintar"), 0, .8), "bebe": (("25-quem-ja-morreu", "bebe"), 0, 1.0), "notificacao": ((E43, "notificacao"),), "ding": ((E43, "ding"),),
    "porta": ((C15, "porta_abre"), 0, .7), "luz": ((E43, "impacto_luz"),), "coral": ((E43, "coral_brilho"), 0, 1.9, .02, .7), "brilho": ((E9, "brilho_roupa"), 0, 1.3, .01, .6), "vapor": ((E11, "vapor_raiva"), 0, 1.0, .02, .4), "queda": ((E43, "queda"),), "baque": ((E43, "baque"),), "moedas": ((E43, "moedas"),), "risadinha": (("30-por-que-deus-nao-acaba-com-o-diabo", "risadinha"),),
    "pisada": ((C16, "pisada"),), "coracao": ((E43, "coracao"), 0, 1.0), "abraco": ((E43, "abraco"),)}.items(): corta(n, *a)
# chacoalho da caixa: batidinhas secas de madeira/papelão; tecla: clique curto
ff("-f", "lavfi", "-i", "anoisesrc=c=brown:d=0.9:r=48000:a=0.9:seed=3", "-af", "bandpass=f=420:w=520,volume='if(lt(mod(t,0.085),0.03),exp(-mod(t,0.085)*90)*(0.6+0.4*sin(t*17)),0)':eval=frame,volume=6,afade=t=out:st=0.6:d=0.3", "-ac", "2", "-b:a", "192k", X + "chacoalho.mp3")
ff("-f", "lavfi", "-i", "anoisesrc=c=white:d=0.05:r=48000:a=0.6:seed=9", "-af", "bandpass=f=2600:w=1800,volume='exp(-t*140)':eval=frame", "-ac", "2", "-b:a", "192k", X + "tecla.mp3")
B = []
def s(sfx, t, pico, duck=-6, al=False): B.append({"sfx": sfx, "t": round(max(0, t), 3), "pico": pico, "alinha": al, "duck": duck})
# ---- gancho ----
s("tum", .02, -15, -4); s("chacoalho", 0, -17, -4); s("chacoalho", 1.0, -21); s("carimbo", w("H1", "estragar"), -16, -5, True)
s("whoosh", b["H2"] - .14, -20)
for i in range(2): s("pop", b["H2"] + .1 + i * .09, -22, -5, True)
s("whoosh_mole", w("H2", "terceiro") - .05, -22); s("tum", w("H2", "terceiro") + .3, -18, -6, True)
for i in range(5): s("pop", w("H2", "quase") + i * .11, -21.5, -5, True)
s("abraco", w("H2", "amor") - .05, -20); s("boing", w("H2", "amor"), -23)
s("whoosh_mole", b["H3"] - .12, -21); s("chacoalho", b["H3"], -19, -5); s("porta", w("H3", "dentro") - .1, -20); s("slam", w("H3", "caixa") + .04, -14, -5, True)
# ---- 1: Eli ----
s("whoosh_mole", b["A1"] - .15, -21); s("carimbo", b["A1"] + .12, -18, -6, True)
for i in range(6): s("pisada", b["A1"] + .5 + i * .3, -23.5, -5, True)
s("whoosh_mole", w("A2", "filhos") - .22, -22); rb = w("A2", "roubavam"); s("splash", rb - .05, -18, -6, True); s("whoosh_mole", rb + .55, -23); s("tum", rb + .92, -18, -6, True)
sb = w("A2", "E"); s("whoosh", sb - .2, -20); s("susto", sb + .02, -18, -6)
s("whoosh_mole", b["A3"] - .15, -22); s("pop", w("A3", "bronca") - .15, -20, -5, True); s("pop", w("A3", "e") + .1, -23, -5, True)
mo = w("A3", "morreram") + .1; s("whoosh_mole", w("A3", "Os") - .18, -23); s("apagar", mo, -18, -5); s("apagar", mo + .42, -18, -5); s("boom", mo + .5, -19, -6, True)
# ---- 2: Davi ----
s("whoosh", b["B1"] - .16, -20); s("carimbo", b["B1"] + .12, -18, -6, True)
for t in (b["B1"] + .2, w("B1", "nunca"), w("B1", "não")): s("boing", t, -22)
s("whoosh_mole", b["B2"] - .1, -22); s("whoosh", b["B2"] + .15, -21); s("whoosh", w("B2", "derrubou") - .1, -19); s("tum", w("B2", "derrubou") + .28, -15, -5, True); ch = w("B2", "gigante") + .22; s("terra", ch, -13, -5, True); s("boing", ch + .12, -21)
s("whoosh_mole", w("B2", "Mas") - .2, -22); s("pop", w("B2", "nunca") + .05, -21, -5, True); s("bebe", w("B2", "contrariou") + .1, -21); s("pop", w("B2", "filho") - .2, -21, -5, True)
cr = w("B3", "cresceu"); s("whoosh_mole", b["B3"] - .15, -22); s("boing", cr - .04, -21); s("tum", cr + .32, -16.5, -6, True)
tr = w("B3", "trono"); s("whoosh", w("B3", "e") + .06, -20); s("slam", tr, -15.5, -5, True); s("tilintar", tr + .45, -20); s("pop", w("B3", "vivo") - .32, -20, -5, True)
ac = w("B3", "Acabou") - .05; s("whoosh_mole", ac - .1, -22); s("tilintar", ac + .3, -16, -5, True); s("boom", ac + .3, -16, -5, True); s("tilintar", ac + .62, -20, -5, True); s("tilintar", ac + .82, -23, -5, True)
# ---- pausa do EU QUERO ----
s("whoosh_mole", b["Q1"] - .16, -21); s("chacoalho", b["Q1"], -20, -5); an = w("Q1", "Antes"); s("boing", an - .2, -21); s("tum", an + .03, -18, -6, True)
cm, qr = w("Q1", "comenta"), w("Q1", "QUERO"); s("whoosh", cm - .2, -21)
for i in range(8): s("tecla", cm + .1 + (qr + .2 - cm) * (i + .5) / 8, -23, -4)
s("pop", qr + .42, -17, -5, True); s("notificacao", w("Q1", "eu", 2) - .02, -19)
s("whoosh_mole", w("Q1", "Bíblia") - .1, -22); s("whoosh_mole", w("Q1", "conversa") - .12, -22); s("whoosh_mole", w("Q1", "e") - .12, -22); s("ding", w("Q1", "e") + .42, -19)
# ---- 3: José ----
ab = w("C1", "abre") + .04; s("chacoalho", b["C1"] - .05, -18, -4); s("chacoalho", b["C1"] + .35, -16, -4); s("luz", ab, -14, -5); s("whoosh", ab, -19); s("coral", ab + .05, -18, -7)
s("brilho", b["C2"], -21); s("pop", w("C2", "túnica"), -20, -5, True); s("whoosh_mole", w("C2", "Jacó") - .18, -22); s("pop", w("C2", "só") - .05, -20, -5, True); s("pano", w("C2", "Pro") - .2, -18); s("brilho", w("C2", "José"), -20)
s("whoosh", b["C3"] - .16, -21)
for i in range(3): s("tum", b["C3"] + .06 + i * .1, -17.5, -6, True)
s("vapor", w("C3", "viram") + .1, -21); s("whoosh_mole", w("C3", "e") - .18, -22); s("pop", w("C3", "e") + .1, -21, -5, True); fa = w("C3", "falar"); s("pop", fa + .02, -20, -5, True); s("pop", fa + .24, -20, -5, True)
pc = w("C4", "poço") - .02; s("whoosh_mole", b["C4"] - .14, -22); s("queda", pc - 1.0, -19); s("baque", pc, -13.5, -5, True); s("terra", pc + .02, -16, -5, True)
ve = w("C4", "venderam"); s("whoosh_mole", ve - .28, -22); s("moedas", ve + .3, -18); s("moedas", ve + .85, -20)
te, pr = w("C5", "ter"), w("C5", "preferido"); s("whoosh_mole", b["C5"] - .16, -22); s("coracao", b["C5"] + .02, -18, -4); s("whoosh", te - .15, -20); s("slam", pr, -14, -5, True)
s("whoosh_mole", b["F1"] - .16, -22); so = w("F1", "Sobrou"); um = w("F1", "um")
for i in range(9): s("pop", b["F1"] + .5 + i * .17, -24.5, -4, True)
s("tum", so + .02, -19, -6, True)
for i in range(4): s("pop", um + .12 + i * .12, -21.5, -4, True)
# ---- grupo da família ----
s("whoosh", b["F2"] - .16, -21); s("pop", w("F2", "manda") + .08, -18, -5, True); s("pop", w("F2", "pergunta") + .03, -18, -5, True); s("notificacao", w("F2", "quem") + .3, -20); pf = w("F2", "preferido"); s("notificacao", pf + .05, -20); s("risadinha", pf + .2, -21); s("notificacao", pf + .62, -21)
s("whoosh_mole", FIM - .42, -22)
json.dump({"musica": {"origem": "composição própria em MIDI (tools/musica_preferido18.py) com o soundfont FluidR3 GM; sem crédito"}, "sfx": {}, "sfx_origem": "acervo dos episódios anteriores + síntese local (tools/som_preferido18.py)",
    "mix": {"musica_fala_db": -18.5, "musica_silencio_db": -11.5, "fade_final_s": .05, "camas": [], "batidas": sorted(B, key=lambda x: x["t"])}}, open(EP + "som.json", "w"), ensure_ascii=False, indent=1)
print(len(B), "efeitos")
