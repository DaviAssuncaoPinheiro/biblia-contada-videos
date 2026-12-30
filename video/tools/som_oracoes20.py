"""Efeitos do curto 20: recorta do acervo (sem gastar crédito), sintetiza chacoalho/tecla e escreve som.json preso às palavras.
Uso: python3 tools/som_oracoes20.py  &&  python3 tools/mix.py episodios/curto-20-oracoes"""
import json, os, subprocess
EP = "episodios/curto-20-oracoes/"; A = EP + "audio/"; X = A + "sfx/"; os.makedirs(X, exist_ok=True)
W = json.load(open(A + "words.json")); b = {k["id"]: k["start"] for k in W["blocks"]}; FIM = W["total"]
def w(bl, t, n=1): return [x["start"] for x in W["words"] if x["block"] == bl and x["text"].strip(".,:!?").lower() == t.lower()][n - 1]
def ff(*a): subprocess.run(["ffmpeg", "-v", "error", "-y", *a], check=True)
def corta(nome, src, ini=0, dur=None, ent=.005, sai=.2):
    p = f"episodios/{src[0]}/audio/sfx/{src[1]}.mp3"; d = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p])); dur = min(dur or d, d - ini)
    ff("-ss", str(ini), "-t", str(dur), "-i", p, "-af", f"afade=t=in:d={ent},afade=t=out:st={max(0, dur - sai)}:d={sai}", "-b:a", "192k", X + nome + ".mp3")
E6, E9, E11, E21, E43, C15, C16 = "06-miguel-vs-diabo", "09-nao-tenha-medo", "11-coisas-que-deus-odeia", "21-anjo-da-guarda", "43-deus-nao-aguenta-calado", "curto-15-ceia-perfeita", "curto-16-fornalha"
for n, a in {"whoosh": ((C16, "whoosh"),), "whoosh_mole": ((C16, "whoosh_mole"),), "tum": ((E43, "tum"),), "pop": ((E43, "pop"),), "carimbo": ((E43, "carimbo"),), "slam": ((E43, "slam"), 0, .9), "boom": ((C16, "boom"),), "terra": ((E43, "impacto_terra"), 0, 1.3), "racha": ((E43, "terra_racha"), 0, .9, .01, .4),
    "boing": ((E43, "boing"),), "susto": ((E43, "susto"),), "notificacao": ((E43, "notificacao"),), "ding": ((E43, "ding"),), "luz": ((E43, "impacto_luz"),), "coral": ((E43, "coral_brilho"), 0, 1.9, .02, .7), "coro": ((E9, "coro_gloria"), 0, 2.0, .05, .8), "brilho": ((E9, "brilho_roupa"), 0, 1.3, .01, .6), "tilintar": ((E43, "tilintar"), 0, .8),
    "bebe": (("25-quem-ja-morreu", "bebe"), 0, 1.0), "splash": ((E43, "splash"), 0, .8), "asas": ((E21, "asas_grandes"), 0, 1.1, .02, .4), "quebra": ((E21, "quadro_cai"), 0, 1.1), "riser": ((E9, "riser"), 1.6, 1.4, .1, .04), "moedas": ((E43, "moedas"),), "risadinha": (("30-por-que-deus-nao-acaba-com-o-diabo", "risadinha"),),
    "multidao": ((E6, "multidao"), 0, 2.2, .1, .5), "mar": ((E6, "mar"), 0, 2.6, .25, .7), "roda": ((E9, "roda_gira"), 0, 1.2, .05, .4), "baque": ((E43, "baque"),), "pano": ((E11, "pano"),), "queda": ((E43, "queda"),), "bronze": ((E43, "tilintar"), 0, .8)}.items(): corta(n, *a)
# tecla do celular; despertador (campainha dupla); bigorna (toque de metal)
ff("-f", "lavfi", "-i", "anoisesrc=c=white:d=0.05:r=48000:a=0.6:seed=9", "-af", "bandpass=f=2600:w=1800,volume='exp(-t*140)':eval=frame", "-ac", "2", "-b:a", "192k", X + "tecla.mp3")
ff("-f", "lavfi", "-i", "aevalsrc='0.4*(sin(2*PI*1980*t)+0.6*sin(2*PI*3170*t)+0.35*sin(2*PI*5230*t))*exp(-mod(t\\,0.055)*38)':d=0.95:s=48000", "-af", "afade=t=out:st=0.8:d=0.15,highpass=f=700", "-ac", "2", "-b:a", "192k", X + "despertador.mp3")
ff("-f", "lavfi", "-i", "aevalsrc='0.4*(sin(2*PI*820*t)*exp(-t*5)+0.7*sin(2*PI*2193*t)*exp(-t*8)+0.5*sin(2*PI*3541*t)*exp(-t*12))':d=1.0:s=48000", "-af", "afade=t=out:st=0.7:d=0.3", "-ac", "2", "-b:a", "192k", X + "bigorna.mp3")
B = []
def s(sfx, t, pico, duck=-6, al=False): B.append({"sfx": sfx, "t": round(max(0, t), 3), "pico": pico, "alinha": al, "duck": duck})
# ---- gancho: o céu manda, o peso esmaga ----
at, ac, ma = w("H1", "atendeu"), w("H1", "acabou"), w("H1", "mal")
s("luz", 0, -17, -4); s("asas", .05, -19, -4); s("coral", .02, -21, -4); s("pop", at + .05, -18, -5, True); s("brilho", at + .05, -22)
s("boing", ac, -23); s("whoosh", ma - .16, -20); s("terra", ma + .08, -12.5, -4, True); s("tum", ma + .09, -14, -4, True); s("racha", ma + .1, -18, -4)
s("whoosh_mole", b["H2"] - .14, -22); s("whoosh", w("H2", "terceira") - .1, -20); s("tum", w("H2", "terceira") + .35, -16, -5, True); s("pop", w("H2", "você") - .06, -18, -5, True); s("whoosh_mole", w("H2", "você") - .1, -23); s("carimbo", w("H2", "fez"), -17, -5, True)
# ---- 1: me dá mais um ----
um = w("A1", "um"); s("whoosh", b["A1"] - .16, -21); s("carimbo", b["A1"] + .1, -18, -6, True); s("pop", w("A1", "me"), -20, -5, True); s("asas", um - .75, -22); s("tum", um + .02, -18, -5, True)
me, mo, de = w("A2", "me"), w("A2", "morro"), w("A2", "deu"); s("whoosh_mole", b["A2"] - .16, -22); s("pano", w("A2", "marido") - .1, -20); s("whoosh", me - .16, -20)
for i in range(3): s("pano", me + .25 + i * .42, -23, -4)
s("slam", mo, -14.5, -5, True); s("asas", de - .45, -21); s("pop", de, -16, -5, True); s("whoosh_mole", de + .05, -22); s("bebe", de + .28, -20); s("brilho", de + .1, -22)
d2 = w("A3", "deu"); s("whoosh_mole", b["A3"] - .14, -22); s("pop", w("A3", "outro") - .38, -20, -5, True); s("asas", d2 - .45, -21); s("tum", d2 + .12, -16.5, -5, True); s("boing", d2 + .18, -24); s("bebe", w("A3", "parto") + .02, -25)
# ---- 2: me dá mais tempo ----
s("whoosh_mole", b["B1"] - .16, -22); s("carimbo", b["B1"] + .1, -18, -6, True); s("despertador", b["B1"] - .02, -21, -4); s("despertador", w("B1", "me") + .5, -26, -4); s("tum", b["B2"] - .3, -20, -4, True)
s("whoosh_mole", b["B2"] - .12, -22); s("pop", w("B2", "rei") - .03, -21, -5, True); s("boom", w("B2", "morrer") + .1, -20, -5, True); s("whoosh_mole", w("B2", "Chorou") - .16, -23); s("luz", w("B2", "orou") - .06, -20)
ga = w("B2", "ganhou"); s("whoosh", ga - .1, -17); s("tum", ga + .42, -15.5, -5, True); s("coral", ga + .42, -20, -5); s("carimbo", w("B2", "quinze") + .05, -17, -5, True)
nas, man, enc = w("B3", "nasceu"), w("B3", "Manassés"), w("B3", "encheu"); s("whoosh_mole", b["B3"] - .14, -22); s("pop", nas - .02, -19, -5, True); s("bebe", nas + .1, -22); s("riser", man - 1.05, -22, -4); s("quebra", man, -13.5, -4, True); s("boom", man + .02, -15, -5, True)
s("whoosh", w("B3", "Que") - .16, -21); s("mar", enc - .2, -18, -4); s("boom", enc, -17, -5, True); s("pop", w("B3", "sangue") - .06, -22, -5, True)
# ---- pausa do EU QUERO ----
s("whoosh_mole", b["Q1"] - .16, -21); s("tum", b["Q1"] + .16, -17, -5, True); s("boing", b["Q1"] + .2, -24); cm, qr = w("Q1", "comenta"), w("Q1", "QUERO"); s("whoosh", cm - .2, -21)
for i in range(8): s("tecla", cm + .1 + (qr + .2 - cm) * (i + .5) / 8, -23, -4)
s("pop", qr + .42, -17, -5, True); s("notificacao", w("Q1", "eu", 2) - .02, -19); s("whoosh_mole", w("Q1", "Bíblia") - .1, -22); s("whoosh_mole", w("Q1", "conversa") - .12, -22); s("whoosh_mole", w("Q1", "e") - .12, -22); s("ding", w("Q1", "e") + .42, -19)
# ---- 3: uma vida igual à dele ----
s("whoosh", b["C1"] - .16, -20); s("carimbo", b["C1"] + .1, -17, -6, True); s("splash", b["C1"] + .45, -22); s("pop", b["C1"] + .3, -22, -5, True); s("tilintar", w("C1", "dele"), -22)
s("luz", b["C2"] - .1, -18); s("coro", b["C2"], -22, -4); s("whoosh_mole", w("C2", "Mas") - .16, -22); s("brilho", w("C2", "vizinho") - .05, -21); s("pop", w("C2", "quis") - .04, -19, -5, True); s("bronze", w("C2", "igual"), -21)
s("luz", b["C3"] - .1, -19); s("boom", w("C3", "avisou"), -16, -5, True); s("whoosh_mole", w("C3", "ele") - .14, -22)
for x in ("filhos", "terra", "gado"): t = w("C3", x); s("whoosh", t - .32, -19, -4); s("tum", t, -14.5, -5, True); s("whoosh_mole", t + .3, -20, -4)
qu = w("C4", "quer"); s("whoosh_mole", b["C4"] - .16, -22); s("multidao", b["C4"] - .05, -23, -4); s("pop", w("C4", "não") - .05, -19, -5, True); s("whoosh", w("C4", "a") - .14, -20); s("multidao", w("C4", "a") - .05, -19.5, -4); s("slam", qu, -15, -5, True)
ab, er = w("C5", "deu") - .22, w("C5", "E"); s("luz", b["C5"] - .1, -18); s("asas", b["C5"] - .05, -20); s("pop", ab, -15, -5, True); s("coral", ab, -21); s("whoosh_mole", er - .14, -22); s("roda", er, -18, -4); s("moedas", w("C5", "levou"), -19)
# ---- hoje ----
fe = w("D1", "fez"); s("whoosh_mole", b["D1"] - .18, -22); s("carimbo", fe, -16, -5, True); s("susto", fe + .02, -20)
al, pe, nm, pr = w("D2", "alguém"), w("D2", "e"), w("D3", "não"), w("D3", "preço"); s("whoosh_mole", b["D2"] - .2, -22); s("whoosh", al - .06, -20); s("pop", w("D2", "celular") + .04, -18, -5, True); s("luz", pe - .1, -20); s("pop", w("D2", "Deus") - .04, -20, -5, True); s("asas", w("D2", "igual"), -21)
s("whoosh_mole", b["D3"] - .14, -22); s("whoosh", nm - .1, -18); s("boom", nm + .3, -18, -5, True); s("slam", pr, -14.5, -5, True); s("moedas", pr + .12, -20)
na, pq = w("F1", "não"), w("F1", "porque"); s("luz", b["F1"] - .08, -19); s("asas", b["F1"], -22); s("carimbo", na + .04, -13.5, -5, True); s("tum", na + .04, -16, -5, True); s("whoosh", pq - .06, -21); s("bigorna", w("F1", "viu") + .02, -19); s("susto", w("F1", "viu") + .05, -23)
q, i_ = w("F2", "quem"), w("F2", "insistindo"); s("whoosh", b["F2"] - .18, -21); s("notificacao", b["F2"] - .04, -21); s("notificacao", b["F2"] + .16, -23); s("pop", q + .03, -18, -5, True); s("pop", i_ + .15, -19, -5, True); s("notificacao", i_ + .78, -20); s("risadinha", i_ + .85, -22)
s("whoosh_mole", FIM - .42, -22)
json.dump({"musica": {"origem": "composição própria em MIDI (tools/musica_oracoes20.py) com o soundfont FluidR3 GM; sem crédito"}, "sfx": {}, "sfx_origem": "acervo dos episódios anteriores + síntese local (tools/som_oracoes20.py)",
    "mix": {"musica_fala_db": -18.5, "musica_silencio_db": -11.5, "fade_final_s": .05, "camas": [], "batidas": sorted(B, key=lambda x: x["t"])}}, open(EP + "som.json", "w"), ensure_ascii=False, indent=1)
print(len(B), "efeitos")
