"""Cria a pasta de código de um episódio novo a partir da base do ep. 27.
uso: python3 tools/nova_base.py <NN> <slug> <CompId> "ITEM 1|ITEM 2|ITEM 3|ITEM 4" "<título>" """
import re, sys
from pathlib import Path
nn, slug, comp, itens, tit = sys.argv[1:6]; S = Path("src/episodios/27-nao-vai-existir-no-ceu"); D = Path("src/episodios") / slug; D.mkdir(exist_ok=True)
ln = lambda s: s.replace("27-nao-vai-existir-no-ceu", slug).replace("ep. 27", f"ep. {nn}").replace("Ep. 27", f"Ep. {nn}")
(D / "tempos.ts").write_text(ln((S / "tempos.ts").read_text()))
(D / "comum.tsx").write_text(ln((S / "comum.tsx").read_text()).replace("4 coisas que NÃO vão existir no céu", tit))
(D / f"cta{nn}.tsx").write_text(ln((S / "cta27.tsx").read_text()).replace("Celular27", f"Celular{nn}"))
x = ln((S / "index.tsx").read_text()).replace("4 coisas que NÃO vão existir no céu", tit)
x = re.sub(r"const ITENS = .*", "const ITENS = [" + ", ".join(f'{{ t: INI.i{i+1}, txt: "{t}" }}' for i, t in enumerate(itens.split("|"))) + "];", x)
x = x.replace("EP27", f"EP{nn}").replace("PLANOS27", f"PLANOS{nn}").replace("SFX27", f"SFX{nn}").replace("Ep27", f"Ep{nn}").replace("cta27", f"cta{nn}")
x = re.sub(r"\n// planos1.*", "\n// planos1 gancho · planos2 item 1 · cta CTA de 8 s · planos4 item 2 · planos5 item 3 · planos6 item 4 · planos7 final (emenda com o quadro 0)", x)
(D / "index.tsx").write_text(x)
ini = {1: "0", 2: "INI.i1", 4: "INI.i2", 5: "INI.i3", 6: "INI.i4", 7: "INI.final"}
for n in ini:
    p = D / f"planos{n}.tsx"
    if not p.exists(): p.write_text(f'''import type {{ Ap }} from "../../estilo/apoio";
import {{ INI, Ov, Plano, Sfx, V }} from "./comum";
import {{ Campo27 }} from "../27-nao-vai-existir-no-ceu/kit27";
// provisório
export const PLANOS_{n}: Plano[] = [{{ de: {ini[n]}, {"" if n == 1 else "virada: true, "}cena: (a) => <V><Campo27 id="p{n}" /><Ov id="p{n}o" a={{a}} k={{1}} x={{960}} y={{1050}} s={{2}} /></V> }}];
export const APOIO_{n}: Ap[] = [];
export const SFX_{n}: Sfx[] = [];
void INI;
''')
Path(f"src/entradas/ep{nn}.tsx").write_text(f'''// Entrada leve: só o ep. {nn} (ENTRY=src/entradas/ep{nn}.tsx node tools/stills4.mjs {comp}Mudo ...)
import {{ Composition, registerRoot }} from "remotion";
import {{ Ep{nn}, QUADROS_EP{nn} }} from "../episodios/{slug}";
import {{ FolhaKit{nn} }} from "../episodios/{slug}/folhaKit";
registerRoot(() => <>
  <Composition id="{comp}Mudo" component={{Ep{nn}}} durationInFrames={{QUADROS_EP{nn}}} fps={{30}} width={{1920}} height={{1080}} defaultProps={{{{ semAudio: true }}}} />
  <Composition id="FolhaKit{nn}" component={{FolhaKit{nn}}} durationInFrames={{2}} fps={{30}} width={{1920}} height={{1080}} />
</>);
''')
