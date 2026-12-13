"""Etapa 4: gera a narração por bloco (com stitching de contexto), une com silêncios e grava words.json.
uso: python3 tools/voz.py episodios/<slug> [C3,C8 ...]   (lista opcional = regenerar só esses blocos)"""
import json, subprocess, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
from el import tts_ts

ep = Path(sys.argv[1]); only = sys.argv[2].split(",") if len(sys.argv) > 2 else None
R = json.loads((ep / "roteiro.json").read_text())
V = R["voz"]; B = R["blocos"]; out = ep / "audio" / "voz"; out.mkdir(parents=True, exist_ok=True)
SR = 48000

for i, b in enumerate(B):
    mp3 = out / f"{b['id']}.mp3"
    if only is None and mp3.exists() or (only is not None and b["id"] not in only):
        continue
    vz = b.get("voz", "narr"); vid = R.get("vozes", {}).get(vz, V)["voice_id"]
    mesmas = [x for x in B if x.get("voz", "narr") == vz]; j = mesmas.index(b)
    prev = " ".join(x["texto"] for x in mesmas[max(0, j - 2):j]) or None
    nxt = mesmas[j + 1]["texto"] if j + 1 < len(mesmas) else None
    tts_ts(b["texto"], vid, mp3, model=V["model"], prev=prev, nxt=nxt, seed=b.get("seed"))
    print("gerado", b["id"])

# decode, trim leading/trailing silence padding lightly, concat with gaps; words from alignment
def dur(p):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)]))

t = 0.0; words = []; blocks = []; lst = []
ini = R.get("silencio_inicial", 0)  # respiro antes da 1ª palavra (gancho visual/sonoro sem fala)
if ini:
    sil0 = out / f"sil_{int(ini*1000)}.wav"
    if not sil0.exists():
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", f"anullsrc=r={SR}:cl=mono", "-t", str(ini), str(sil0)], check=True)
    lst.append(sil0); t += ini
for i, b in enumerate(B):
    gap = b.get("silencio_antes", R["silencio_padrao"]) if i else 0.0
    if gap:
        sil = out / f"sil_{int(gap*1000)}.wav"
        if not sil.exists():
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", f"anullsrc=r={SR}:cl=mono", "-t", str(gap), str(sil)], check=True)
        lst.append(sil); t += gap
    wav = out / f"{b['id']}.wav"
    VZ = R.get("vozes", {}).get(b.get("voz", "narr"), {})
    af = []
    if VZ.get("pitch"):  # voz mais grave sem mudar a duração (os tempos das palavras continuam valendo)
        af.append(f"asetrate=44100*{VZ['pitch']},aresample=44100,atempo={1/VZ['pitch']:.5f}")
    if VZ.get("tempo"):  # fala mais rápida; os tempos do alinhamento são divididos pelo mesmo fator
        af.append(f"atempo={VZ['tempo']}")
    if VZ.get("eco"):
        af.append("aecho=0.8:0.6:60|110:0.25|0.15")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(out / f"{b['id']}.mp3")] + (["-af", ",".join(af)] if af else []) + ["-ar", str(SR), "-ac", "1", str(wav)], check=True)
    d = dur(wav)
    al = json.loads((out / f"{b['id']}.mp3.json").read_text())["alignment"]
    chars, st, en = al["characters"], al["character_start_times_seconds"], al["character_end_times_seconds"]
    tp = VZ.get("tempo", 1.0); st = [x / tp for x in st]; en = [x / tp for x in en]
    w = ""; ws = None
    for c, s, e in zip(chars + [" "], st + [0], en + [0]):
        if c.isspace():
            if w:
                words.append({"text": w, "start": round(t + ws, 3), "end": round(t + we, 3), "block": b["id"]})
            w = ""; ws = None
        else:
            if ws is None: ws = s
            w += c; we = e
    blocks.append({"id": b["id"], "start": round(t, 3), "end": round(t + d, 3), "speechStart": round(t + st[0], 3), "speechEnd": round(t + en[-1], 3)})
    lst.append(wav); t += d

tail = R.get("silencio_final", 1.2)  # respiro no fim
(out / "concat.txt").write_text("".join(f"file '{p.resolve()}'\n" for p in lst))
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(out / "concat.txt"), "-af", f"apad=pad_dur={tail}", "-ar", str(SR), "-ac", "1", str(ep / "audio" / "voz.wav")], check=True)
total = dur(ep / "audio" / "voz.wav")
(ep / "audio" / "words.json").write_text(json.dumps({"total": round(total, 3), "blocks": blocks, "words": words}, ensure_ascii=False, indent=1))
print(f"voz.wav {total:.2f}s, {len(words)} palavras")
for b in blocks: print(b)
