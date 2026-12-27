"""Mix da prévia SEM narração: trilha + efeitos, sem o abaixamento sob a fala. Uso: python3 tools/mix_previa.py episodios/<slug> [lufs=-16]
Lê audio/words.json (só a duração), audio/musica.mp3, audio/sfx/*.mp3 e som.json["mix"]["batidas"]. Saída: audio/mix_previa.wav"""
import json, subprocess, sys
import numpy as np
SR = 48000; ep = sys.argv[1]; A = ep + "/audio/"; alvo = float(sys.argv[2]) if len(sys.argv) > 2 else -16.0
N = round(json.load(open(A + "words.json"))["total"] * SR); cfg = json.load(open(ep + "/som.json"))["mix"]
def load(p): return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).copy()
def grava(p, x): subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ar", str(SR), "-ac", "2", "-i", "-", p], input=(np.clip(x, -1, 1) * 32767).astype("<i2").tobytes(), check=True)
def mede(p):
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", p, "-af", "loudnorm=print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
    return json.loads(r[r.rindex("{"): r.rindex("}") + 1])
m = load(A + "musica.mp3"); mus = np.zeros((N, 2), np.float32); mus[: min(N, len(m))] = m[:N]
mus *= 10 ** (-21 / 20) / (np.sqrt(np.mean(mus ** 2)) + 1e-9); cache = {}
for h in cfg["batidas"]:
    x = cache.setdefault(h["sfx"], load(A + "sfx/" + h["sfx"] + ".mp3")); pk = np.abs(x).max(); a = int(h["t"] * SR) - (int(np.argmax(np.abs(x).max(1))) if h.get("alinha") else 0)
    x = x * 10 ** ((h["pico"] + 2) / 20) / pk
    if a < 0: x = x[-a:]; a = 0
    mus[a: a + len(x)] += x[: max(0, N - a)]
out = A + "mix_previa.wav"; g = 1.0
for _ in range(3):
    y = np.tanh(mus * g / .82) * .82; grava(out, y); d = alvo - float(mede(out)["input_i"])
    if abs(d) < .1: break
    g *= 10 ** (d / 20)
print({k: v for k, v in mede(out).items() if k in ("input_i", "input_tp", "input_lra")}, out)
