"""Cola a PAUSA "EU QUERO" (áudio final do ep. 8: voz + trilha + efeitos) no mix de outro episódio.
uso: python3 tools/cola_pausa.py episodios/<slug>
Requisitos: o roteiro.json tem os blocos P1–P4 com o mesmo texto e silêncios (vozes copiadas de pausa-eu-quero/voz)
e o bloco seguinte com silencio_antes 0.35; o mix.wav já foi gerado por tools/mix.py.
Substitui audio/mix.wav a partir de P1 − 0,05 s por pausa-eu-quero/pausa_mix.wav, com emendas de 25 ms."""
import json, subprocess, sys, os
import numpy as np

SR = 48000
ep = sys.argv[1]
raiz = os.path.join(os.path.dirname(__file__), "..", "pausa-eu-quero")
P = json.load(open(os.path.join(raiz, "pausa.json")))
W = json.load(open(os.path.join(ep, "audio", "words.json")))
B = {b["id"]: b for b in W["blocks"]}
t0 = B["P1"]["start"]
for k, v in P["blocos"].items():  # confere que a pausa do episódio tem os mesmos tempos
    assert abs((B[k]["start"] - t0) - v["start"]) < 0.01, f"bloco {k} fora do tempo da pausa salva"
assert abs((B["I2a"]["start"] - t0) - P["proximo_bloco_em"]) < 0.01, "o bloco depois da pausa precisa de silencio_antes 0.35"

def load(p):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).copy()

mix = load(os.path.join(ep, "audio", "mix.wav"))
pz = load(os.path.join(raiz, "pausa_mix.wav"))
i0 = int(round((t0 + P["audio_inicio"]) * SR)); n = len(pz); x = 25 * SR // 1000
ramp = np.linspace(0, 1, x, dtype=np.float32)[:, None]
seg = mix[i0:i0 + n].copy()
novo = pz.copy()
novo[:x] = seg[:x] * (1 - ramp) + pz[:x] * ramp
novo[-x:] = pz[-x:] * (1 - ramp) + seg[-x:] * ramp
mix[i0:i0 + n] = novo
pcm = (np.clip(mix, -1, 1) * 32767).astype("<i2").tobytes()
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ar", str(SR), "-ac", "2", "-i", "-", os.path.join(ep, "audio", "mix.wav")], input=pcm, check=True)
print(f"pausa colada de {t0 + P['audio_inicio']:.3f}s a {t0 + P['audio_fim']:.3f}s")
