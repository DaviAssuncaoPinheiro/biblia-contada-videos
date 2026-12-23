"""ElevenLabs helpers (HTTP). The key comes from ELEVENLABS_API_KEY (.env) and/or the network proxy; never printed."""
import base64, json, os, sys, time, urllib.request, urllib.error
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
API = "https://api.elevenlabs.io"

def _key():
    k = os.environ.get("ELEVENLABS_API_KEY")
    if not k:
        env = ROOT / ".env"
        if env.exists():
            for line in env.read_text().splitlines():
                if line.startswith("ELEVENLABS_API_KEY="):
                    k = line.split("=", 1)[1].strip()
    return k or "proxy-injected"

def req(path, body=None, method=None, raw=False, retries=3, form=None):
    headers = {"xi-api-key": _key()}
    data = None
    if form is not None:
        data, ctype = form
        headers["Content-Type"] = ctype
    elif body is not None:
        data = json.dumps(body).encode()
        headers["Content-Type"] = "application/json"
    for i in range(retries):
        try:
            r = urllib.request.Request(API + path, data=data, headers=headers, method=method or ("POST" if data else "GET"))
            with urllib.request.urlopen(r, timeout=600) as resp:
                b = resp.read()
                return b if raw else json.loads(b)
        except urllib.error.HTTPError as e:
            msg = e.read().decode(errors="replace")[:500]
            if e.code in (429, 500, 502, 503) and i < retries - 1:
                time.sleep(3 * (i + 1)); continue
            raise RuntimeError(f"HTTP {e.code} {path}: {msg}")

VOICE_SETTINGS = {"stability": 0.5, "similarity_boost": 0.75, "style": 0.0, "use_speaker_boost": True}

def tts_ts(text, voice_id, out_mp3, model="eleven_v4", fmt="mp3_44100_192", prev=None, nxt=None, lang="pt", seed=None):
    """TTS with character timestamps. Writes out_mp3 and out_mp3.json (alignment)."""
    body = {"text": text, "model_id": model, "voice_settings": dict(VOICE_SETTINGS)}
    if model.startswith("eleven_v4"):
        body["voice_settings"] = {"stability": 0.5, "similarity_boost": 0.75}
    if lang and model != "eleven_multilingual_v2":
        body["language_code"] = lang
    if prev: body["previous_text"] = prev
    if nxt: body["next_text"] = nxt
    if seed is not None: body["seed"] = seed
    try:
        d = req(f"/v1/text-to-speech/{voice_id}/with-timestamps?output_format={fmt}", body)
    except RuntimeError as e:
        if "output_format" in str(e) or "403" in str(e):
            d = req(f"/v1/text-to-speech/{voice_id}/with-timestamps?output_format=mp3_44100_128", body)
        else:
            raise
    Path(out_mp3).write_bytes(base64.b64decode(d["audio_base64"]))
    al = d.get("normalized_alignment") or d.get("alignment")
    Path(str(out_mp3) + ".json").write_text(json.dumps({"alignment": d.get("alignment"), "normalized": d.get("normalized_alignment"), "text": text}, ensure_ascii=False))
    return al

def sfx(prompt, out, seconds=None, influence=0.5, loop=False):
    body = {"text": prompt, "prompt_influence": influence}
    if seconds: body["duration_seconds"] = seconds
    if loop: body["loop"] = True
    b = req("/v1/sound-generation?output_format=mp3_44100_192", body, raw=True)
    Path(out).write_bytes(b)

def stt(path, lang="por"):
    boundary = "----elbnd" + str(int(time.time()))
    parts = []
    def field(n, v):
        parts.append(f"--{boundary}\r\nContent-Disposition: form-data; name=\"{n}\"\r\n\r\n{v}\r\n".encode())
    field("model_id", "scribe_v1")
    field("language_code", lang)
    field("timestamps_granularity", "word")
    field("tag_audio_events", "false")
    data = Path(path).read_bytes()
    parts.append(f"--{boundary}\r\nContent-Disposition: form-data; name=\"file\"; filename=\"{Path(path).name}\"\r\nContent-Type: audio/mpeg\r\n\r\n".encode() + data + b"\r\n")
    parts.append(f"--{boundary}--\r\n".encode())
    return req("/v1/speech-to-text", form=(b"".join(parts), f"multipart/form-data; boundary={boundary}"))

if __name__ == "__main__":
    print(json.dumps(req("/v1/user/subscription").get("character_count")))
