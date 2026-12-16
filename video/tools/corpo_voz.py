"""Corpo em Guerra: narração por fala, encaixada na linha do tempo fixa do vídeo (FALAS de src/corpo/ep01/roteiro.ts).
uso: python3 tools/corpo_voz.py episodios/corpo-01-acido-pra-metal [i,j ...]   (lista opcional = regenerar essas falas, índice 0..)
Saída: audio/voz.wav (DURACAO s), audio/falas.json (início/fim reais de cada fala, para reescrever FALAS)."""
import json, re, subprocess, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
from el import tts_ts

ROOT = Path(__file__).resolve().parents[1]
ep = ROOT / sys.argv[1] if not Path(sys.argv[1]).is_absolute() else Path(sys.argv[1])
only = [int(x) for x in sys.argv[2].split(",")] if len(sys.argv) > 2 else None
R = json.loads((ep / "roteiro.json").read_text())
src = (ROOT / R.get("roteiro_ts", "src/corpo/ep01/roteiro.ts")).read_text()
FALAS = [{"de": float(m[0]), "ate": float(m[1]), "texto": m[2]} for m in re.findall(r'\{ de: ([\d.]+), ate: ([\d.]+), texto: "([^"]+)"', src)]
DUR = R["duracao"]; SR = 48000
out = ep / "audio" / "voz"; out.mkdir(parents=True, exist_ok=True)

def dur(p):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)]))

for i, f in enumerate(FALAS):
    mp3 = out / f"f{i:02d}.mp3"
    if (only is None and mp3.exists()) or (only is not None and i not in only):
        continue
    cfg = R["falas"].get(str(i), {})
    vz = R["vozes"][cfg.get("voz", "globi")]
    txt = cfg.get("tts", f["texto"])
    prev = " ".join(x["texto"] for x in FALAS[max(0, i - 2):i]) or None
    nxt = FALAS[i + 1]["texto"] if i + 1 < len(FALAS) else None
    tts_ts(txt, vz["voice_id"], mp3, model=R["modelo"], prev=prev, nxt=nxt, seed=cfg.get("seed"))
    print("gerado", i, txt)

# encaixe: cada fala começa no seu `de`; se não couber até a próxima, acelera (até max_tempo) e depois adianta o início
pos = []; fim_ant = 0.0
for i, f in enumerate(FALAS):
    cfg = R["falas"].get(str(i), {}); vz = R["vozes"][cfg.get("voz", "globi")]
    al = json.loads((out / f"f{i:02d}.mp3.json").read_text())["alignment"]
    s0 = max(0.0, al["character_start_times_seconds"][0] - 0.03); s1 = al["character_end_times_seconds"][-1] + 0.12
    tempo = vz.get("tempo", 1.0) * cfg.get("tempo", 1.0)
    d = (s1 - s0) / tempo
    prox = FALAS[i + 1]["de"] if i + 1 < len(FALAS) else DUR - 0.6
    ini = f["de"] + cfg.get("atraso", 0.0)
    cabe = prox - 0.08 - ini
    if d > cabe:
        t2 = min(R["max_tempo"] / tempo, d / cabe)
        tempo *= t2; d = (s1 - s0) / tempo
    if d > cabe:
        ini = max(fim_ant + 0.1, prox - 0.08 - d)
    af = [f"atrim={s0:.3f}:{s1:.3f}", "asetpts=PTS-STARTPTS"]
    if abs(tempo - 1) > 1e-3: af.append(f"atempo={tempo:.4f}")
    if vz.get("pitch"): af.append(f"asetrate=44100*{vz['pitch']},aresample=44100,atempo={1/vz['pitch']:.5f}")
    if vz.get("megafone"): af += ["highpass=f=420", "lowpass=f=3600", "acrusher=bits=10:mix=0.25", "volume=1.6", "aecho=0.7:0.5:45:0.3"]
    wav = out / f"f{i:02d}.wav"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(out / f"f{i:02d}.mp3"), "-af", ",".join(af), "-ar", str(SR), "-ac", "1", str(wav)], check=True)
    d = dur(wav)
    pos.append({"i": i, "de": round(ini, 3), "ate": round(ini + d, 3), "tempo": round(tempo, 3), "texto": f["texto"], "janela": [f["de"], f["ate"]]})
    fim_ant = ini + d

# mixa as falas na linha do tempo
inputs = []; flt = []
for k, p in enumerate(pos):
    inputs += ["-i", str(out / f"f{p['i']:02d}.wav")]
    ms = int(p["de"] * 1000); flt.append(f"[{k}]adelay={ms}|{ms}[a{k}]")
flt.append("".join(f"[a{k}]" for k in range(len(pos))) + f"amix=inputs={len(pos)}:normalize=0,apad=whole_dur={DUR},atrim=0:{DUR}[o]")
subprocess.run(["ffmpeg", "-v", "error", "-y"] + inputs + ["-filter_complex", ";".join(flt), "-map", "[o]", "-ar", str(SR), "-ac", "1", str(ep / "audio" / "voz.wav")], check=True)
(ep / "audio" / "falas.json").write_text(json.dumps(pos, ensure_ascii=False, indent=1))
for p in pos:
    print(f"{p['i']:2d} {p['de']:6.2f}-{p['ate']:6.2f} (janela {p['janela'][0]:5.1f}-{p['janela'][1]:5.1f}) x{p['tempo']:.2f} {p['texto']}")
