"""Efeitos do ep. 45: recorta do acervo dos episódios anteriores (sem gastar crédito).
Uso: python3 tools/som_ep45.py && node tools/som_ep.mjs 45-casa-que-deus-nao-abencoa PLANOS45 SFX45 && python3 tools/som_ep45.py nivel && python3 tools/mix.py episodios/45-casa-que-deus-nao-abencoa"""
import glob, json, os, subprocess, sys
EP = "episodios/45-casa-que-deus-nao-abencoa/"; X = EP + "audio/sfx/"; os.makedirs(X, exist_ok=True)
if sys.argv[1:] == ["nivel"]:  # baixos: audíveis, sempre abaixo da voz
    j = json.load(open(EP + "som.json"))
    for b in j["mix"]["batidas"]: b["pico"] = round(-24 + (b["pico"] + 26), 1); b["duck"] = -6
    json.dump(j, open(EP + "som.json", "w"), ensure_ascii=False, indent=1); print(len(j["mix"]["batidas"]), "batidas ajustadas"); sys.exit()
# nome: (início, duração, entrada, saída) ou 0 = inteiro
T = {n: 0 for n in "baque boing brilho_roupa carimbo carimbo_forte ding gravar impacto_luz marca_texto notificacao papel_arranca poof pop porta risadinha risco risco_disco snip splash susto tapa terra_racha whoosh".split()}
T.update({"aparicao": (0, 2.0, .05, .9), "caneta": (0, .7, .01, .2), "choro": (0, 1.6, .05, .6), "coral_brilho": (0, 2.2, .03, 1.0), "coro_gloria": (0, 2.6, .15, 1.2), "criancas": (0, 1.8, .1, .7), "gafanhotos": (0, 2.2, .1, .7), "livro_abre": (0, 1.3, .01, .4), "luz": (0, 2.2, .3, .9), "luz_passa": (0, 1.9, .05, .8), "multidao": (1, 1.6, .1, .6),
          "pagina": (0, .8, .01, .3), "passaros": (0, 3.0, .3, 1.0), "passos_corrida": (0, 1.0, .02, .3), "riser": (0, 1.9, .1, .3), "rolo_papel": (0, 1.2, .01, .4), "sino": (0, 2.4, .005, 1.2), "sinos_alegria": (0, 2.4, .02, 1.1), "sub_drop": (0, 1.8, .02, .9), "tambor_hit": (0, 1.4, .005, .7), "tic_tac": (0, 1.8, .02, .4), "tilintar": (0, 1.2, .01, .6), "tum": (0, .9, .005, .4), "vapor_raiva": (0, 1.2, .02, .4), "vento_seco": (1, 2.6, .5, 1.1), "zumbido": (0, 1.8, .08, .5)})
for nome, c in T.items():
    fs = sorted(f for f in glob.glob(f"episodios/*/audio/sfx/{nome}.mp3") if "/45-" not in f); p = next((f for f in fs if "/43-" in f or "/07-" in f), fs[0])
    d = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p])); i, n, e, s = c or (0, d, .005, min(.25, d / 3)); i = min(i, max(0, d - n)); n = min(n, d - i)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(i), "-t", str(n), "-i", p, "-af", f"afade=t=in:d={e},afade=t=out:st={max(0, n - s)}:d={s}", "-ac", "2", "-b:a", "192k", X + nome + ".mp3"], check=True)
j = json.load(open(EP + "som.json")) if os.path.exists(EP + "som.json") else {}
j.update({"musica": {"origem": "composição própria em MIDI (tools/musica_ep45.py) com o soundfont FluidR3 GM; sem crédito"}, "sfx": {}, "sfx_origem": "acervo dos episódios anteriores (tools/som_ep45.py)"})
j.setdefault("mix", {}).update({"musica_fala_db": -18.5, "musica_silencio_db": -11, "fade_final_s": .05}); json.dump(j, open(EP + "som.json", "w"), ensure_ascii=False, indent=1)
print(len(os.listdir(X)), "efeitos")
