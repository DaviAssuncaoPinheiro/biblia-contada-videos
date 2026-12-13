"""Etapa 5 (geração): trilha (ElevenLabs Music, composition plan alinhado aos blocos) + efeitos (ElevenLabs SFX v3).
uso: python3 tools/som_gerar.py episodios/<slug> [musica|sfx|tudo]   (só gera o que não existe)"""
import json, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
from el import req

ep = Path(sys.argv[1]); what = sys.argv[2] if len(sys.argv) > 2 else "tudo"
S = json.loads((ep / "som.json").read_text())
out = ep / "audio"; (out / "sfx").mkdir(parents=True, exist_ok=True)

if what in ("musica", "tudo") and not (out / "musica.mp3").exists():
    G = S["musica"]["global"]
    plan = {"chunks": [{"text": f"[{s['nome']}]\n(instrumental)", "duration_ms": s["ms"], "positive_styles": G + s["estilo"],
                        "negative_styles": S["musica"]["negativo"], "context_adherence": "high"} for s in S["musica"]["secoes"]]}
    b = req("/v1/music?output_format=mp3_44100_192", {"composition_plan": plan, "model_id": "music_v2_5"}, raw=True)
    (out / "musica.mp3").write_bytes(b); print("musica ok", len(b))

if what in ("sfx", "tudo"):
    for k, v in S["sfx"].items():
        p = out / "sfx" / f"{k}.mp3"
        if p.exists(): continue
        body = {"text": v["prompt"], "model_id": "eleven_text_to_sound_v3", "prompt_influence": v.get("influencia", 0.5)}
        if v.get("s"): body["duration_seconds"] = v["s"]
        if v.get("loop"): body["loop"] = True
        p.write_bytes(req("/v1/sound-generation?output_format=mp3_44100_192", body, raw=True)); print("sfx", k)
