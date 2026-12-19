# Mixagem dos anúncios (lote 1): como tools/mix.py + dur, musica_secoes, duck e fade final. uso: python3 tools/admix.py episodios/<ep>
"""Mixagem do episódio: python3 tools/mix.py episodios/<slug>
Hierarquia voz > efeitos > música. Lê audio/voz.wav, audio/words.json, audio/musica.mp3, audio/sfx/*.mp3 e som.json["mix"].
- voz intacta (só o ganho do master);
- música 21 dB abaixo da voz enquanto há fala e 13 dB abaixo nos silêncios, com envelope suave (sem cortes);
- SFX só nos vãos entre palavras: camas abaixam 24 dB sob a fala, batidas somem (-40 dB); picos alvo no master;
- master -14 LUFS integrado, true peak <= -1 dBTP (limitador + medição ffmpeg loudnorm).
Saída: audio/mix.wav (48 kHz estéreo) e audio/mix_relatorio.json."""
import json, subprocess, sys, os
import numpy as np

SR, MS = 48000, 1000
ep = sys.argv[1]
A = os.path.join(ep, "audio")
cfg = json.load(open(os.path.join(ep, "som.json")))["mix"]
W = json.load(open(os.path.join(A, "words.json")))
TOTAL = cfg.get("dur", W["total"]); N = int(round(TOTAL * SR))
db = lambda x: 10 ** (np.asarray(x) / 20)

def load(path, ch=2):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ac", str(ch), "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, ch).copy()
def fit(x, n):
    out = np.zeros((n, x.shape[1]), np.float32); m = min(n, len(x)); out[:m] = x[:m]; return out
def escreve(path, x):
    pcm = (np.clip(x, -1, 1) * 32767).astype("<i2").tobytes()
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ar", str(SR), "-ac", "2", "-i", "-", path], input=pcm, check=True)
def mede(x):
    import tempfile; tmp = tempfile.gettempdir() + "/_admix_meas.wav"; escreve(tmp, x)
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", tmp, "-af", "loudnorm=I=-14:TP=-1:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
    return json.loads(r[r.rindex("{"): r.rindex("}") + 1])
def rms_db(x): return float(20 * np.log10(np.sqrt(np.mean(np.square(x))) + 1e-12))
def suaviza(x, win):
    k = np.ones(win) / win; pad = np.pad(x, (win, win), mode="edge")
    return np.convolve(pad, k, mode="same")[win:-win]
def amostras(env_ms):
    return np.interp(np.arange(N) / SR * MS, np.arange(len(env_ms)), env_ms).astype(np.float32)[:, None]

# ---------- voz e máscara de fala pela energia (os 'end' do alinhamento colam nas palavras seguintes) ----------
voz = fit(load(os.path.join(A, "voz.wav")), N)
B = SR // 100; nfr = N // B
r = 20 * np.log10(np.sqrt(np.mean(np.square(voz[: nfr * B, 0]).reshape(nfr, B), 1)) + 1e-9)
v = r > np.percentile(r, 95) - 38
vd = v.copy()
for k in range(1, 7): vd |= np.roll(v, k) | np.roll(v, -k)      # +-60 ms
on = np.flatnonzero(np.diff(np.r_[0, vd.astype(np.int8), 0])); reg = list(zip(on[::2], on[1::2]))
for (a, b), (c, d) in zip(reg, reg[1:]):
    if c - b < 20: vd[b:c] = True                                  # vão < 200 ms = fala contínua
fala = np.repeat(vd, 10)[: int(TOTAL * MS) + 1]
fala = np.pad(fala, (0, int(TOTAL * MS) + 1 - len(fala)))
falaS = amostras(fala.astype(np.float32))[:, 0] > 0.5
vaos = [(a / 100, b / 100) for a, b in zip(*[iter(np.flatnonzero(np.diff(np.r_[1, vd.astype(np.int8), 1])))] * 2)]
voz_db = rms_db(voz[falaS])

# ---------- música ----------
mus = fit(load(os.path.join(A, "musica.mp3")), N)
tms = np.arange(len(fala)) / MS
fdb = np.full(len(fala), float(cfg["musica_fala_db"]), np.float32); sdb = np.full(len(fala), float(cfg["musica_silencio_db"]), np.float32)
for sec in cfg.get("musica_secoes", []):
    m = tms >= sec["de"]; fdb[m] = sec["fala_db"]; sdb[m] = sec["silencio_db"]
alvo = np.where(fala, fdb, sdb).astype(np.float32)
alvo = np.minimum(alvo, np.roll(alvo, -150))          # abaixa 150 ms antes da palavra
env = suaviza(alvo, 400)                               # rampas de ~0,4 s (ducking por envelope)
# nível de referência da música = RMS em janelas de 3 s (segue a dinâmica da trilha)
mus_mono = np.abs(mus).mean(1)
blk = 3 * SR; nb = -(-N // blk)  # sem bloco vazio quando a duração é múltipla de 3 s
rb = np.array([np.sqrt(np.mean(np.square(mus_mono[i * blk:(i + 1) * blk])) + 1e-12) for i in range(nb)])
rb_ms = np.interp(np.arange(len(env)) / MS, (np.arange(nb) + 0.5) * 3, 20 * np.log10(rb + 1e-9))
g = voz_db - suaviza(np.maximum(rb_ms, rb_ms.max() - 18), 1500) + env
gl = db(g); fade = int(cfg["fade_final_s"] * MS); gl[-fade:] *= np.linspace(1, 0, fade) ** 1.5
mus *= amostras(gl)

# ---------- SFX ----------
cache = {}
def sfx(nome):
    if nome not in cache: cache[nome] = load(os.path.join(A, "sfx", nome + ".mp3"))
    return cache[nome]
falaC = (fala | np.roll(fala, -100)).astype(np.float32); duck_c = db(suaviza(np.where(falaC > 0, -24.0, 0.0).astype(np.float32), 120))
duck_b = db(suaviza(np.where(fala | np.roll(fala, -60), -40.0, 0.0).astype(np.float32), 60))
fmask = amostras(suaviza(np.where(fala | np.roll(fala, -60), 1.0, 0.0).astype(np.float32), 60))[:, 0]
# (fala | roll) já antecipa: o efeito sai antes da palavra começar
def monta_sfx(comp):
    """comp = dB somados aos picos (compensa o ganho do master para o pico final cair no alvo).
    Devolve a soma e cada evento (trecho já com ducking) para o relatório."""
    tot = np.zeros((N, 2), np.float32); ev = []
    dc, dbb = amostras(duck_c), amostras(duck_b)
    for c in cfg["camas"]:
        x = sfx(c["sfx"]); a, b = int(c["de"] * SR), min(N, int(c["ate"] * SR)); n = b - a
        seg = np.concatenate([x] * (n // len(x) + 2))[:n].copy()
        f = min(int(0.3 * SR), n // 3)
        seg[:f] *= np.linspace(0, 1, f)[:, None]; seg[-f:] *= np.linspace(1, 0, f)[:, None]
        seg *= (amostras(db(suaviza(falaC * c["duck"], 120)))[a:b] if "duck" in c else dc[a:b])
        livre = ~falaS[a:b]                                   # o pico alvo vale onde a cama aparece: nos vãos
        ref = np.abs(seg[livre]).max() if livre.any() else np.abs(seg).max()
        seg *= db(c["pico"] + comp) / (ref + 1e-9)
        tot[a:b] += seg; ev.append(("cama", c["sfx"], a, b, c["pico"], seg))
    for h in cfg["batidas"]:
        x = sfx(h["sfx"]).copy()
        off = int(np.argmax(np.abs(x).max(1))) if h.get("alinha") else 0
        a = int(h["t"] * SR) - off
        x *= db(h["pico"] + comp) / (np.abs(x).max() + 1e-9)
        if a < 0: x = x[-a:]; a = 0
        b = min(N, a + len(x))
        if "duck" in h:   # batida que pode soar sob a fala, só abaixada `duck` dB (carimbos, riscos sincronizados com a palavra)
            seg = x[: b - a] * db(h["duck"] * fmask[a:b])[:, None]
        else:
            seg = x[: b - a] * dbb[a:b]
        tot[a:b] += seg; ev.append(("batida", h["sfx"], a, b, h["pico"], seg))
    return tot, ev

# ---------- master ----------
def limita(x, teto_db=-1.6):
    teto = float(db(teto_db)); B = 96
    nb = len(x) // B + 1
    pk = np.pad(np.abs(x).max(1), (0, nb * B - len(x))).reshape(nb, B).max(1)
    pk = np.maximum(pk, np.maximum(np.roll(pk, -1), np.roll(pk, 1)))
    gg = np.minimum(1, teto / (pk + 1e-9))
    for k in range(1, nb): gg[k] = min(gg[k], gg[k - 1] + (1 - gg[k - 1]) * 0.025)
    for k in range(nb - 2, -1, -1): gg[k] = min(gg[k], gg[k + 1] + 0.15)
    ga = np.interp(np.arange(len(x)) / B, np.arange(nb), gg).astype(np.float32)[:, None]
    return x * ga, ga

comp = 0.0
for it in range(3):
    fx, ev = monta_sfx(comp)
    bruto = voz + mus + fx
    G = -14.0 - float(mede(bruto)["input_i"])
    comp = -G                                     # o pico do SFX no master = pico alvo
FF = int(0.35 * SR); FADE = np.ones((N, 1), np.float32); FADE[-FF:, 0] = np.linspace(1, 0, FF) ** 2
bruto = bruto * FADE
master, glim = limita(bruto * float(db(G)))
for it in range(2):                               # ajuste fino pós-limitador
    m = mede(master); d = -14.0 - float(m["input_i"])
    if abs(d) < 0.05: break
    G += d; master, glim = limita(bruto * float(db(G)))
m = mede(master)
out = os.path.join(A, "mix.wav"); escreve(out, master)

# ---------- relatório ----------
gM = float(db(G)); glim_amostras = glim
vozM, musM, fxM = voz * gM, mus * gM, fx * gM
silS = ~falaS
rel = {
    "vaos_sem_fala_s": [[round(a, 2), round(b, 2)] for a, b in vaos],
    "loudnorm": {k: m[k] for k in ["input_i", "input_tp", "input_lra", "input_thresh"]},
    "voz_rms_fala_dBFS": round(rms_db(vozM[falaS]), 1),
    "musica_rms_sob_fala_dBFS": round(rms_db(musM[falaS]), 1),
    "musica_rms_silencios_dBFS": round(rms_db(musM[silS]), 1),
    "musica_vs_voz_na_fala_dB": round(rms_db(musM[falaS]) - rms_db(vozM[falaS]), 1),
    "musica_vs_voz_nos_silencios_dB": round(rms_db(musM[silS]) - rms_db(vozM[falaS]), 1),
    "sfx_picos_dBFS": [],
    "sfx_sobre_palavra": [],
}
for tipo, nome, a, b, alvo_pk, seg in ev:
    seg = seg * gM * glim_amostras[a:b]; pk = 20 * np.log10(np.abs(seg).max() + 1e-12)
    sob = np.abs(seg[falaS[a:b]]).max() if falaS[a:b].any() else 0
    rel["sfx_picos_dBFS"].append({"tipo": tipo, "sfx": nome, "t": round(a / SR, 2), "pico": round(float(pk), 1), "alvo": alvo_pk})
    rel["sfx_sobre_palavra"].append({"sfx": nome, "t": round(a / SR, 2), "pico_sob_fala_dBFS": round(float(20 * np.log10(sob + 1e-12)), 1)})
json.dump(rel, open(os.path.join(A, "mix_relatorio.json"), "w"), ensure_ascii=False, indent=2)
print(json.dumps(rel["loudnorm"], indent=1))
for k in ["voz_rms_fala_dBFS", "musica_rms_sob_fala_dBFS", "musica_rms_silencios_dBFS", "musica_vs_voz_na_fala_dB", "musica_vs_voz_nos_silencios_dB"]: print(k, rel[k])
for e, s in zip(rel["sfx_picos_dBFS"], rel["sfx_sobre_palavra"]): print(f'{e["tipo"]:6} {e["sfx"]:16} t={e["t"]:6}  pico {e["pico"]:6} (alvo {e["alvo"]})  sob fala {s["pico_sob_fala_dBFS"]}')
print("saída:", out)
