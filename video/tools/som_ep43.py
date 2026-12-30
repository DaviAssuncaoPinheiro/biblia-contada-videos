"""Efeitos do ep. 43: recorta do acervo dos episódios anteriores (sem gastar crédito) e sintetiza o despertador.
Uso: python3 tools/som_ep43.py && node tools/som_ep.mjs 43-deus-nao-aguenta-calado PLANOS43 SFX43 && python3 tools/som_ep43.py nivel && python3 tools/mix.py episodios/43-deus-nao-aguenta-calado"""
import glob, json, os, subprocess, sys
EP = "episodios/43-deus-nao-aguenta-calado/"; X = EP + "audio/sfx/"; os.makedirs(X, exist_ok=True)
if sys.argv[1:] == ["nivel"]:  # efeitos no mesmo nível do curto da fornalha: audíveis, sempre abaixo da voz
    j = json.load(open(EP + "som.json"))
    for b in j["mix"]["batidas"]: b["pico"] = round(-23 + (b["pico"] + 26), 1); b["duck"] = -5
    json.dump(j, open(EP + "som.json", "w"), ensure_ascii=False, indent=1); print(len(j["mix"]["batidas"]), "batidas ajustadas"); sys.exit()
def ff(*a): subprocess.run(["ffmpeg", "-v", "error", "-y", *a], check=True)
# nome: (arquivo do acervo, início, duração, entrada, saída)
T = {"abraco": 0, "asas": 0, "baque": 0, "boing": 0, "boom": (0, 1.6, .005, .8), "caneta": (0, .7, .01, .2), "carimbo": 0, "coral_brilho": (0, 2.2, .03, 1.0), "coro_gloria": (0, 2.6, .15, 1.2), "corrente": 0, "corrida": 0, "ding": 0,
     "esticar": 0, "gota": 0, "impacto_luz": 0, "impacto_terra": (0, 1.6, .005, .8), "livro_abre": (0, 1.3, .01, .4), "luz": (0, 2.2, .3, .9), "luz_passa": (0, 1.9, .05, .8), "mar": (0, 3.0, .1, 1.2), "marca_texto": 0, "mastigar": 0, "moedas": 0, "multidao": (1, 1.4, .1, .6),
     "notificacao": 0, "ondas": (0, 2.2, .2, .9), "pagina": (0, .8, .01, .3), "papel_arranca": 0, "passos_corrida": (0, 1.0, .02, .3), "pedra": 0, "pop": 0, "porta": 0, "queda": (0, 1.2, .02, .6), "relogio_rapido": (0, 1.3, .01, .2), "risco": 0, "rolo_papel": (0, 1.2, .01, .4),
     "slam": (0, 1.2, .005, .7), "splash": 0, "splat": 0, "susto": 0, "tic_tac": (0, 1.8, .02, .4), "tilintar": (0, 1.2, .01, .6), "tremor": (0, 1.2, .1, .5), "tremor_chao": (0, 1.6, .05, .7), "trovao_suave": (0, 2.4, .05, 1.2), "tum": (0, .9, .005, .4), "vento_seco": (1, 2.6, .5, 1.1), "whoosh": 0, "coracao": (0, 1.4, .02, .3)}
R = {"tapa": ("impacto_testa", 0), "terra_racha": ("pedras", 0), "vida": ("brilho_roupa", (0, 1.5, .01, .7)), "brilho": ("brilho_roupa", (0, 1.1, .01, .6)), "poof": ("poof", 0), "risco_disco": ("risco_disco", 0), "splat": ("splat", 0)}
def corta(nome, arq, c):
    fs = sorted(f for f in glob.glob(f"episodios/*/audio/sfx/{arq}.mp3") if "/43-" not in f); p = next((f for f in fs if "/07-" in f), fs[0])
    d = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p])); i, n, e, s = c or (0, d, .005, min(.25, d / 3)); n = min(n, d - i)
    ff("-ss", str(i), "-t", str(n), "-i", p, "-af", f"afade=t=in:d={e},afade=t=out:st={max(0, n - s)}:d={s}", "-ac", "2", "-b:a", "192k", X + nome + ".mp3")
for n, c in T.items():
    if n not in R: corta(n, n, c)
for n, (a, c) in R.items(): corta(n, a, c)
ff("-f", "lavfi", "-i", "sine=f=1870:d=0.9:r=48000", "-af", "volume='if(lt(mod(t,0.3),0.2),if(lt(mod(t,0.05),0.03),0.5,0.1),0)':eval=frame,lowpass=f=5200,afade=t=out:st=0.75:d=0.15", "-ac", "2", "-b:a", "192k", X + "alarme.mp3")
j = json.load(open(EP + "som.json")) if os.path.exists(EP + "som.json") else {}
j.update({"musica": {"origem": "composição própria em MIDI (tools/musica_ep43.py) com o soundfont FluidR3 GM; sem crédito"}, "sfx": {}, "sfx_origem": "acervo dos episódios anteriores + síntese local (tools/som_ep43.py)"})
j.setdefault("mix", {}).update({"musica_fala_db": -18, "musica_silencio_db": -10.5, "fade_final_s": .05}); json.dump(j, open(EP + "som.json", "w"), ensure_ascii=False, indent=1)
print(len(os.listdir(X)), "efeitos")
