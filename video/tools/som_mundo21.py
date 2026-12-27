"""Efeitos do curto 21: recorta do acervo (sem gastar crédito), sintetiza clique/desligar/corda e escreve som.json preso às palavras.
Uso: python3 tools/som_mundo21.py  &&  python3 tools/mix.py episodios/curto-21-musica   (sem voz ainda: tools/mix_previa.py)"""
import json, os, subprocess
EP = "episodios/curto-21-musica/"; A = EP + "audio/"; X = A + "sfx/"; os.makedirs(X, exist_ok=True)
W = json.load(open(A + "words.json")); b = {k["id"]: k["start"] for k in W["blocks"]}; FIM = W["total"]
def w(bl, t, n=1): return [x["start"] for x in W["words"] if x["block"] == bl and x["text"].strip(".,:!?").lower() == t.lower()][n - 1]
def ff(*a): subprocess.run(["ffmpeg", "-v", "error", "-y", *a], check=True)
def corta(nome, src, ini=0, dur=None, ent=.005, sai=.2):
    p = f"episodios/{src[0]}/audio/sfx/{src[1]}.mp3"; d = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p])); dur = min(dur or d, d - ini); sai = min(sai, dur / 2)
    ff("-ss", str(ini), "-t", str(dur), "-i", p, "-af", f"afade=t=in:d={ent},afade=t=out:st={max(0, dur - sai)}:d={sai}", "-b:a", "192k", X + nome + ".mp3")
E6, E9, E21, E43, C16, C19 = "06-miguel-vs-diabo", "09-nao-tenha-medo", "21-anjo-da-guarda", "43-deus-nao-aguenta-calado", "curto-16-fornalha", "curto-19-livramento"
for n, a in {"whoosh": ((C16, "whoosh"),), "whoosh_mole": ((C16, "whoosh_mole"),), "tum": ((E43, "tum"),), "pop": ((E43, "pop"),), "carimbo": ((E43, "carimbo"),), "slam": ((E43, "slam"), 0, .9), "boom": ((C16, "boom"),), "terra": ((E43, "impacto_terra"), 0, 1.3), "boing": ((E43, "boing"),), "susto": ((E43, "susto"),),
    "notificacao": ((E43, "notificacao"),), "ding": ((E43, "ding"),), "luz": ((E43, "impacto_luz"),), "coral": ((E43, "coral_brilho"), 0, 1.9, .02, .7), "brilho": ((E9, "brilho_roupa"), 0, 1.3, .01, .6), "tilintar": ((E43, "tilintar"), 0, .8), "risco_disco": ((E43, "risco_disco"), 0, .7, .005, .15), "parou": ((E9, "tape_stop"), 0, 1.1, .005, .3),
    "pedras": ((C16, "pedras"), 0, 1.5, .01, .5), "motor": ((C19, "motor"), 0, 1.6, .1, .6), "buzina": ((C19, "buzina"), 0, .5, .005, .1), "porta": ((E21, "porta"), 0, .9), "povo": ((E6, "multidao"), 0, 2.0, .1, .5), "livro": ((E9, "livro_abre"), 0, 1.2), "tapa": ((E43, "tapa"),), "coracao": ((E43, "coracao"), 0, 1.0), "casco": ((C19, "casco"),),
    "desafina": ((E6, "harpa_desafinada"), 0, 1.0, .005, .4), "moedas": ((E43, "moedas"),), "risadinha": (("30-por-que-deus-nao-acaba-com-o-diabo", "risadinha"),), "pano": (("11-coisas-que-deus-odeia", "pano"),)}.items(): corta(n, *a)
# tecla do celular; botão do rádio; rádio morrendo (tom que despenca)
ff("-f", "lavfi", "-i", "anoisesrc=c=white:d=0.05:r=48000:a=0.6:seed=9", "-af", "bandpass=f=2600:w=1800,volume='exp(-t*140)':eval=frame", "-ac", "2", "-b:a", "192k", X + "tecla.mp3")
ff("-f", "lavfi", "-i", "aevalsrc='0.6*sin(2*PI*180*t)*exp(-t*60)+0.4*sin(2*PI*2400*t)*exp(-t*160)+0.35*sin(2*PI*1500*max(t-0.07\\,0))*exp(-max(t-0.07\\,0)*150)*gt(t\\,0.07)':d=0.2:s=48000", "-ac", "2", "-b:a", "192k", X + "botao.mp3")
ff("-f", "lavfi", "-i", "aevalsrc='0.35*(sin(2*PI*(520*t-440*t*t))+0.4*sin(2*PI*(1040*t-880*t*t)))*exp(-t*3.2)':d=0.58:s=48000", "-af", "afade=t=out:st=0.4:d=0.18,lowpass=f=2400", "-ac", "2", "-b:a", "192k", X + "apaga.mp3")
B = []
def s(sfx, t, pico, duck=-6, al=False): B.append({"sfx": sfx, "t": round(max(0, t), 3), "pico": pico, "alinha": al, "duck": duck})
# ---- gancho: o pastor brota ----
pe = w("G1", "pecado"); s("motor", 0, -24); s("risco_disco", pe - .12, -14.5, -4); s("boing", pe - .04, -22); s("tum", pe + .06, -15, -5, True); s("susto", pe + .1, -20); s("pedras", pe + .5, -23)
s("whoosh_mole", b["G2"] - .22, -22)
for t in (b["G2"] - .1, w("G2", "músicas"), w("G2", "Bíblia") + .02): s("pop", t + .08, -18, -5, True)
s("whoosh", w("G2", "E") - .16, -21); s("luz", w("G2", "Deus") - .08, -19); s("botao", w("G2", "desligar"), -13, -4); s("apaga", w("G2", "desligar") + .03, -16, -4)
# ---- 1: música de casal ----
s("whoosh_mole", b["A1"] - .18, -22); s("carimbo", b["A1"] + .08, -18, -6, True); s("coracao", w("A1", "casal"), -22); s("whoosh_mole", b["A2"] - .16, -22); s("livro", b["A2"] - .04, -18); s("tum", w("A2", "livro") + .12, -18, -5, True); s("pop", w("A2", "inteiro") + .02, -18, -5, True); s("carimbo", w("A2", "Bíblia"), -20, -6, True); s("pop", w("A2", "amor"), -20, -5, True)
bj = w("A2", "beijo"); s("whoosh_mole", w("A2", "E") - .16, -22); s("pop", w("A2", "começa") + .02, -19, -5, True); s("whoosh_mole", w("A2", "um", 2) - .1, -22); s("pop", bj + .02, -14.5, -5, True); s("whoosh", bj + .1, -21); s("slam", bj + .34, -15, -5, True)
s("luz", w("A3", "Deus") - .1, -18); s("whoosh_mole", w("A3", "deixou"), -20); s("carimbo", w("A3", "deixou"), -17, -5, True)
# ---- 2: a banda da Babilônia ----
aj = w("B2", "ajoelhava"); s("whoosh", b["B1"] - .18, -21); s("carimbo", b["B1"] + .08, -18, -6, True); s("whoosh_mole", b["B2"] - .16, -22); s("whoosh", w("B2", "banda") - .1, -21); s("brilho", w("B2", "rei"), -22); s("povo", w("B2", "todo") - .1, -23, -4)
s("pano", aj - .06, -18); s("terra", aj + .2, -13.5, -4, True); s("tum", aj + .28, -17, -5, True); s("tum", aj + .38, -19, -5, True); s("whoosh_mole", b["B3"] - .16, -22); s("whoosh", w("B3", "E") - .16, -20); s("boom", w("B3", "pé"), -15, -5, True); s("slam", w("B3", "pé") + .01, -16.5, -5, True)
# ---- pausa do EU QUERO ----
s("whoosh_mole", b["Q1"] - .16, -21); s("tum", b["Q1"] + .16, -17, -5, True); s("boing", b["Q1"] + .2, -24); cm, qr = w("Q1", "comenta"), w("Q1", "QUERO"); s("whoosh", cm - .2, -21)
for i in range(8): s("tecla", cm + .1 + (qr + .2 - cm) * (i + .5) / 8, -23, -4)
s("pop", qr + .42, -17, -5, True); s("notificacao", w("Q1", "eu", 2) - .02, -19); s("whoosh_mole", w("Q1", "Bíblia") - .1, -22); s("whoosh_mole", w("Q1", "conversa") - .12, -22); s("whoosh_mole", w("Q1", "e") - .12, -22); s("ding", w("Q1", "e") + .42, -19)
# ---- 3: a que Deus mandou desligar ----
ds, nn, er, dF = w("C1", "desligar"), w("C2", "não"), w("C2", "Era", 2), w("C3", "Deus"); s("whoosh", b["C1"] - .16, -20); s("carimbo", b["C1"] + .1, -17, -6, True); s("luz", w("C1", "Deus") - .08, -19); s("botao", ds, -13, -4); s("apaga", ds + .03, -16, -4)
for i in range(3): s("pop", b["C2"] - .06 + i * .06, -22, -5, True); s("carimbo", nn + .06 + i * .2, -15.5, -4, True)
s("whoosh_mole", er - .16, -22); s("carimbo", w("C2", "louvor"), -18, -5, True); s("luz", dF - .06, -17); s("parou", w("C3", "tira") - .1, -15, -4); s("susto", w("C3", "tira") + .06, -21)
br = w("C3", "barulho"); s("desafina", br - .02, -18, -4); s("boom", br + .05, -14, -5, True); s("pedras", br + .34, -13.5, -4); s("terra", br + .5, -15, -4, True); s("carimbo", w("C3", "mim") - .02, -20, -5, True)
ps = w("C4", "pisavam"); s("whoosh_mole", b["C4"] - .16, -22); s("whoosh", w("C4", "e") - .1, -19); s("slam", ps, -13.5, -5, True); s("terra", ps + .02, -17, -4, True); s("moedas", w("C4", "pobre"), -22)
# ---- a resposta ----
ri, dp = w("D2", "ritmo"), w("D2", "depois"); s("whoosh_mole", b["D1"] - .16, -22); s("susto", w("D1", "pecado") - .02, -21); s("carimbo", w("D1", "pecado"), -18, -5, True); s("luz", b["D2"] - .1, -20); s("carimbo", ri, -17, -5, True); s("brilho", ri + .04, -20); s("whoosh", w("D2", "Reclamou", 2) - .16, -20); s("boom", dp, -14.5, -5, True); s("carimbo", dp + .01, -17, -5, True)
s("whoosh_mole", b["D3"] - .16, -22); s("risadinha", b["D3"] + .1, -23); s("pop", b["D3"] + .52, -18, -5, True); s("whoosh_mole", w("D3", "ou") - .14, -22); s("pop", w("D3", "garrafa") - .06, -18, -5, True); s("tilintar", w("D3", "garrafa") + .1, -21)
dz = w("D3", "desliga"); s("whoosh", dz - .22, -19); s("botao", dz + .02, -11.5, -4); s("tum", dz + .04, -14.5, -5, True); s("apaga", dz + .05, -15, -4)
cn = w("D4", "canta"); s("tecla", b["D4"] - .1, -18); s("motor", b["D4"] - .08, -25); s("carimbo", cn, -17, -5, True); s("pop", cn + .02, -16, -5, True)
# ---- o pastor vem ----
qd, en, vo = w("F1", "quando") - .12, w("F1", "entra"), FIM - 1.35; s("whoosh_mole", b["F1"] - .14, -22); s("susto", w("F1", "troca") - .1, -20); s("botao", qd, -14, -4); s("risco_disco", qd + .01, -18, -4); s("coral", qd + .08, -21); s("ding", qd + .16, -21)
s("porta", en - .34, -19); s("boing", en - .12, -23); s("tum", en + .1, -17, -5, True); s("botao", vo - .04, -14, -4); s("risco_disco", vo - .02, -18, -4); s("pop", vo + .04, -17, -5, True); s("buzina", vo + .55, -24)
s("whoosh_mole", FIM - .42, -22)
json.dump({"musica": {"origem": "composição própria em MIDI (tools/musica_mundo21.py) com o soundfont FluidR3 GM; sem crédito"}, "sfx": {}, "sfx_origem": "acervo dos episódios anteriores + síntese local (tools/som_mundo21.py)",
    "mix": {"musica_fala_db": -17.5, "musica_silencio_db": -9.5, "fade_final_s": .05, "camas": [], "batidas": sorted(B, key=lambda x: x["t"])}}, open(EP + "som.json", "w"), ensure_ascii=False, indent=1)
print(len(B), "efeitos")
