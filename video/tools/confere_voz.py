"""Etapa 4: speech-to-text (ElevenLabs Scribe) no áudio final e comparação palavra a palavra com o roteiro, por bloco."""
import json, re, sys, difflib, unicodedata
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
from el import stt
ep = Path(sys.argv[1])
R = json.loads((ep / "roteiro.json").read_text()); W = json.loads((ep / "audio/words.json").read_text())
norm = lambda s: re.sub(r"[^a-z0-9 ]", " ", unicodedata.normalize("NFD", s.lower()).encode("ascii", "ignore").decode()).split()
cache = ep / "audio/stt.json"
if not cache.exists() or "--novo" in sys.argv:
    cache.write_text(json.dumps(stt(str(ep / "audio/voz.wav")), ensure_ascii=False))
S = json.loads(cache.read_text())
sw = [w for w in S["words"] if w.get("type", "word") == "word"]
bad = []
for b in W["blocks"]:
    ref = norm(next(x["texto"] for x in R["blocos"] if x["id"] == b["id"]))
    hyp = norm(" ".join(w["text"] for w in sw if b["start"] - 0.2 <= w["start"] < b["end"] + 0.1))
    sm = difflib.SequenceMatcher(None, ref, hyp)
    diffs = [(op, " ".join(ref[i1:i2]), " ".join(hyp[j1:j2])) for op, i1, i2, j1, j2 in sm.get_opcodes() if op != "equal"]
    # numbers may come back as digits: accept "18"/"dezoito" etc.
    diffs = [d for d in diffs if not (d[2].isdigit() or d[1].replace(" ", "") == d[2].replace(" ", ""))]
    print(f"{b['id']:4s} {'OK ' if not diffs else 'DIF'} {diffs if diffs else ''}")
    if diffs: bad.append(b["id"])
print("TRANSCRIÇÃO:", S["text"])
print("REGENERAR:", ",".join(bad) if bad else "nenhum")
