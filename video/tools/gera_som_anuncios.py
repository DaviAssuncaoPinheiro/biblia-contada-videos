import json, re, sys, unicodedata
from pathlib import Path
R = Path("/home/user/biblia-contada-videos/video/episodios")
norm = lambda s: re.sub(r"[^a-z0-9-]", "", "".join(c for c in unicodedata.normalize("NFD", s.lower()) if unicodedata.category(c) != "Mn"))
def T(W, b, p, n=1, dv=0.0):
    l = [w for w in W["words"] if w["block"] == b and norm(w["text"]) == norm(p)]
    return round(l[n - 1]["start"] + dv, 3)
def bat(W, sfx, cue, pico, duck=None, alinha=False):
    t = T(W, *cue) if isinstance(cue, (list, tuple)) else cue
    d = {"sfx": sfx, "t": t, "pico": pico, "alinha": alinha}
    if isinstance(cue, (list, tuple)): d["palavra"] = f"{cue[0]}:{cue[1]}"
    if duck is not None: d["duck"] = duck
    return d

# ---------- V1 ----------
ep = R / "anuncio-v1-57-quilos"; W = json.loads((ep / "audio/words.json").read_text())
dur = round(W["total"] + 0.5, 3)
v1 = {
 "musica": {
  "origem": "colagem de trilhas já geradas (sem crédito novo): ep. 03 Davi e Golias (trailer épico/tenso, 0 s) no gancho; ep. 09 'Pause - light invitation' (66 s) abre no produto/oferta",
  "secoes": [{"nome": "Gancho - trailer épico de Davi e Golias", "ms": 6800}, {"nome": "Produto, oferta e CTA - leve, abre", "ms": int(round((dur - 6.8) * 1000)) + 100}],
  "colagem": [{"t": 0, "de": "03-davi-golias", "ini": 0.0}, {"t": 6.8, "de": "09-nao-tenha-medo", "ini": 66.0, "g": 0.85}],
  "xfade": 0.5},
 "mix": {
  "origem": "efeitos reaproveitados (copiados para audio/sfx): ep03 armadura/slam_grande/sub_drop/tambor_hit; ep17 whoosh/pop/pagina/moedas/carimbo_forte/selo_cera/sinos_alegria",
  "dur": dur,
  "musica_fala_db": -15, "musica_silencio_db": -9, "fade_final_s": 1.2,
  "musica_secoes": [{"de": 0.0, "fala_db": -17.5, "silencio_db": -11}, {"de": 6.8, "fala_db": -15.5, "silencio_db": -9.5}],
  "camas": [],
  "batidas": [
   bat(W, "armadura", 0.0, -22, -10),
   bat(W, "slam_grande", ("H1", "quilos."), -12, -4, True),
   bat(W, "sub_drop", ("H1", "quilos."), -15, -4),
   bat(W, "pagina", ("H2", "Bíblia:", 1, -0.05), -23, -10),
   bat(W, "moedas", ("H2", "cinco"), -23, -10),
   bat(W, "tambor_hit", ("H2", "bronze."), -12, -4, True),
   bat(W, "sub_drop", ("H2", "bronze."), -16, -4),
   bat(W, "whoosh", ("P1", "No", 1, -0.1), -21, -8, True),
   bat(W, "pop", ("P1", "Bíblia"), -21, -8),
   bat(W, "pop", ("P1", "sessenta"), -22, -8),
   bat(W, "pop", ("P1", "cenas"), -22, -8),
   bat(W, "pop", ("P2", "mapa,"), -21, -8),
   bat(W, "pop", ("P2", "linha"), -21, -8),
   bat(W, "pop", ("P2", "quiz"), -21, -8),
   bat(W, "whoosh", ("O1", "Tudo", 1, -0.1), -21, -8, True),
   bat(W, "carimbo_forte", ("O1", "vinte"), -18, -8),
   bat(W, "moedas", ("O1", "quarenta"), -23, -10),
   bat(W, "selo_cera", ("O2", "sete"), -18, -8),
   bat(W, "pop", ("CTA", "Toca"), -21, -8),
   bat(W, "pop", ("CTA", "saiba"), -21, -8),
   bat(W, "sinos_alegria", ("CTA", "dentro.", 1, 0.62), -24, -10),
  ]}}
(ep / "som.json").write_text(json.dumps(v1, ensure_ascii=False, indent=1) + "\n")

# ---------- V2 ----------
ep = R / "anuncio-v2-sentimentos"; W = json.loads((ep / "audio/words.json").read_text())
dur = round(W["total"] + 0.5, 3)
v2 = {
 "origem": "reaproveitado, sem geração nova: trilha de 04-como-vai-ser-o-ceu ('New earth - pastoral', a partir de 29,0 s, audio/musica.mp3 já cortada) e efeitos de 15-deus-guarda-suas-lagrimas/audio/sfx (passaros = passaros.mp3; passaros_canto = passaros.mp3 de 5,4 a 8,0 s)",
 "mix": {
  "dur": dur,
  "musica_fala_db": -16, "musica_silencio_db": -10, "fade_final_s": 1.2,
  "musica_secoes": [{"de": 0.0, "fala_db": -16, "silencio_db": -10}],
  "camas": [{"sfx": "passaros", "de": 0.0, "ate": 5.0, "pico": -27, "duck": -6}],
  "batidas": [
   bat(W, "passaros_canto", ("H1", "passarinhos."), -24, -6),
   bat(W, "carimbo", ("H2", "seis.", 1, -0.03), -20, -8),
   bat(W, "whoosh", ("P1", "No", 1, -0.1), -23, -8, True),
   bat(W, "pop", ("P1", "toca"), -21, -8),
   bat(W, "luz", ("P1", "sentindo"), -25, -10),
   bat(W, "pagina", ("P1", "passagens"), -24, -10),
   bat(W, "pop", ("P2", "doze"), -21, -8),
   bat(W, "pop", ("P2", "sessenta"), -22, -8),
   bat(W, "whoosh", ("O1", "Vinte", 1, -0.1), -23, -8, True),
   bat(W, "pop", ("O1", "Vinte"), -21, -8),
   bat(W, "pop", ("O1", "Sem"), -21, -8),
   bat(W, "carimbo", ("O1", "sete", 2), -20, -8),
   bat(W, "sino", ("CTA", "Toca", 1, -0.05), -23, -10),
   bat(W, "pop", ("CTA", "saiba"), -21, -8),
  ]}}
(ep / "som.json").write_text(json.dumps(v2, ensure_ascii=False, indent=1) + "\n")
print("ok")
